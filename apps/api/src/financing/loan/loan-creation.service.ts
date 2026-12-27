import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  FinancingType,
  LoanApplicationStatus,
  LoanStatus,
  Prisma,
} from '../../../generated/prisma';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class LoanCreationService {
  constructor(private readonly prisma: PrismaService) {}

  async createFromApplication(applicationId: string) {
    return this.prisma.$transaction(
      async (tx) => {
        const application = await tx.loanApplication.findUnique({
          where: { id: applicationId },
          include: {
            offer: true,
            partner: true,
            loan: true,
          },
        });

        if (!application) {
          throw new NotFoundException('Application not found');
        }

        if (application.loan) {
          return application.loan; // Idempotent
        }

        if (application.status !== LoanApplicationStatus.ACCEPTED) {
          throw new BadRequestException(
            'Application must be approved and accepted first',
          );
        }

        const hasP2PFunder = !!application.offerId;
        const hasPartnerFunder = !!application.partnerId;

        if (Number(hasP2PFunder) + Number(hasPartnerFunder) !== 1) {
          throw new BadRequestException(
            'Application must have exactly one funder',
          );
        }

        if (hasP2PFunder && !application.offer) {
          throw new BadRequestException('Invalid lending offer');
        }

        if (hasPartnerFunder && application.partner?.status !== 'ACTIVE') {
          throw new BadRequestException('Lending partner is not active');
        }

        if (!application.approvedAmount || !application.tenureDays) {
          throw new BadRequestException(
            'Approved amount and tenure are required',
          );
        }

        const profit = application.proposedProfit ?? new Prisma.Decimal(0);

        if (
          application.financingType === FinancingType.QARD_HASAN &&
          !profit.isZero()
        ) {
          throw new BadRequestException(
            'Qard Hasan cannot have a financing profit',
          );
        }

        if (profit.isNegative()) {
          throw new BadRequestException('Profit cannot be negative');
        }

        const totalRepayable = application.approvedAmount.add(profit);

        const loan = await tx.loan.create({
          data: {
            borrowerId: application.borrowerId,
            loanApplicationId: application.id,
            lendingPartnerId: application.partnerId,
            lendingOfferId: application.offerId,

            principalAmount: application.approvedAmount,
            profitAmount: profit,
            totalRepayable,

            currency: application.currency,
            financingType: application.financingType,
            tenureDays: application.tenureDays,

            status: LoanStatus.PENDING_AGREEMENT,
            approvedAt: application.reviewedAt ?? new Date(),
          },
        });

        return loan;
      },
      {
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      },
    );
  }



async generateRepaymentSchedule(
  loanId: string,
  disbursedAt: Date,
) {
  return this.prisma.$transaction(async (tx) => {
    const loan = await tx.loan.findUnique({
      where: { id: loanId },
      include: { repayments: true },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    if (loan.status !== LoanStatus.ACTIVE) {
      throw new BadRequestException('Loan must be active');
    }

    // Do not create duplicate installments.
    if (loan.repayments.length > 0) {
      return loan.repayments;
    }

    const installmentCount = Math.max(
      1,
      Math.ceil(loan.tenureDays / 30),
    );

    const principalPerInstallment = loan.principalAmount
      .div(installmentCount)
      .toDecimalPlaces(2);

    const profitPerInstallment = loan.profitAmount
      .div(installmentCount)
      .toDecimalPlaces(2);

    let principalAllocated = new Prisma.Decimal(0);
    let profitAllocated = new Prisma.Decimal(0);

    const installments:any[] = [];

    for (let i = 1; i <= installmentCount; i++) {
      const isLast = i === installmentCount;

      const principalDue = isLast
        ? loan.principalAmount.sub(principalAllocated)
        : principalPerInstallment;

      const profitDue = isLast
        ? loan.profitAmount.sub(profitAllocated)
        : profitPerInstallment;

      principalAllocated = principalAllocated.add(principalDue);
      profitAllocated = profitAllocated.add(profitDue);

      const dueDate = new Date(disbursedAt);
      dueDate.setDate(dueDate.getDate() + i * 30);

      installments.push({
        loanId,
        installmentNo: i,
        principalDue,
        profitDue,
        totalDue: principalDue.add(profitDue),
        currency: loan.currency,
        dueDate,
      });
    }

    await tx.loanRepayment.createMany({
      data: installments,
    });

    return tx.loanRepayment.findMany({
      where: { loanId },
      orderBy: { installmentNo: 'asc' },
    });
  });
}

}

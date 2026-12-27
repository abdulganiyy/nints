import {
  Injectable,
  Inject,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import {
  REPAYMENT_GATEWAY,
 type RepaymentGateway,
} from './interface/repayment-gateway.interface';

import { Prisma } from '../../../generated/prisma';
import { randomUUID } from 'crypto';

@Injectable()
export class RepaymentService {
  constructor(
    private readonly prisma: PrismaService,

    @Inject(REPAYMENT_GATEWAY)
    private readonly gateway: RepaymentGateway,
  ) {}

  async findLoanRepayments(
    loanId: string,
    borrowerId: string,
  ) {
    const loan = await this.prisma.loan.findFirst({
      where: {
        id: loanId,
        borrowerId,
      },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    return this.prisma.loanRepayment.findMany({
      where: { loanId },
      include: {
        payments: {
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { installmentNo: 'asc' },
    });
  }

  async findOne(
    repaymentId: string,
    borrowerId: string,
  ) {
    const repayment =
      await this.prisma.loanRepayment.findFirst({
        where: {
          id: repaymentId,
          loan: {
            borrowerId,
          },
        },
        include: {
          loan: true,
          payments: true,
        },
      });

    if (!repayment) {
      throw new NotFoundException('Repayment not found');
    }

    return repayment;
  }

  async initiate(
    repaymentId: string,
    borrowerId: string,
    amount: number,
  ) {
    const repayment =
      await this.prisma.loanRepayment.findFirst({
        where: {
          id: repaymentId,
          loan: {
            borrowerId,
            status: {
              in: ['ACTIVE', 'PARTIALLY_REPAID', 'OVERDUE'],
            },
          },
        },
        include: {
          loan: true,
        },
      });

    if (!repayment) {
      throw new NotFoundException('Repayment not found');
    }

    if (['PAID', 'WAIVED'].includes(repayment.status)) {
      throw new BadRequestException(
        'This installment has already been settled',
      );
    }

    const remaining = new Prisma.Decimal(
      repayment.totalDue,
    ).minus(repayment.amountPaid);

    const paymentAmount = new Prisma.Decimal(amount);

    if (
      paymentAmount.lte(0) ||
      paymentAmount.gt(remaining)
    ) {
      throw new BadRequestException(
        'Payment amount exceeds the remaining installment amount',
      );
    }

    const reference = `LRP-${randomUUID()}`;

    const payment =
      await this.prisma.loanRepaymentPayment.create({
        data: {
          repaymentId,
          amount: paymentAmount,
          currency: repayment.currency,
          reference,
          status: 'PENDING',
        },
      });

    try {
      const initiated = await this.gateway.initiate({
        reference,
        amount: paymentAmount.toString(),
        currency: repayment.currency,
        borrowerId,
        loanId: repayment.loanId,
      });

      await this.prisma.loanRepaymentPayment.update({
        where: { id: payment.id },
        data: {
          providerReference: initiated.providerReference,
        },
      });

      return {
        paymentId: payment.id,
        reference,
        amount: paymentAmount.toString(),
        authorizationUrl: initiated.authorizationUrl,
        status: 'PENDING',
      };
    } catch (error) {
      await this.prisma.loanRepaymentPayment.update({
        where: { id: payment.id },
        data: { status: 'FAILED' },
      });

      throw error;
    }
  }

  async verify(paymentId: string, borrowerId: string) {
    const payment =
      await this.prisma.loanRepaymentPayment.findFirst({
        where: {
          id: paymentId,
          repayment: {
            loan: {
              borrowerId,
            },
          },
        },
        include: {
          repayment: {
            include: {
              loan: true,
            },
          },
        },
      });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.status === 'SUCCESSFUL') {
      return payment;
    }

    if (payment.status !== 'PENDING') {
      throw new BadRequestException(
        'Payment is not awaiting verification',
      );
    }

    const verification = await this.gateway.verify(
      payment.reference,
    );

    if (!verification.successful) {
      await this.prisma.loanRepaymentPayment.updateMany({
        where: {
          id: payment.id,
          status: 'PENDING',
        },
        data: {
          status: 'FAILED',
        },
      });

      throw new BadRequestException('Payment was not successful');
    }

    return this.prisma.$transaction(async (tx) => {
      // Claim the pending payment exactly once.
      const claimed = await tx.loanRepaymentPayment.updateMany({
        where: {
          id: payment.id,
          status: 'PENDING',
        },
        data: {
          status: 'SUCCESSFUL',
          providerReference: verification.providerReference,
          transactionId: verification.transactionId,
          paidAt: new Date(),
        },
      });

      if (claimed.count !== 1) {
        const existing =
          await tx.loanRepaymentPayment.findUnique({
            where: { id: payment.id },
          });

        if (existing?.status === 'SUCCESSFUL') {
          return existing;
        }

        throw new ConflictException(
          'Payment has already been processed',
        );
      }

      const repayment = payment.repayment;

      const newAmountPaid = new Prisma.Decimal(
        repayment.amountPaid,
      ).plus(payment.amount);

      const fullyPaid = newAmountPaid.gte(
        repayment.totalDue,
      );

      await tx.loanRepayment.update({
        where: { id: repayment.id },
        data: {
          amountPaid: newAmountPaid,
          status: fullyPaid ? 'PAID' : 'PARTIAL',
          paidAt: fullyPaid ? new Date() : null,
        },
      });

      const loan = repayment.loan;

      const newTotalRepaid = new Prisma.Decimal(
        loan.totalRepaid,
      ).plus(payment.amount);

      const fullyRepaid = newTotalRepaid.gte(
        loan.totalRepayable,
      );

      await tx.loan.update({
        where: { id: loan.id },
        data: {
          totalRepaid: newTotalRepaid,
          status: fullyRepaid
            ? 'COMPLETED'
            : 'PARTIALLY_REPAID',
          completedAt: fullyRepaid ? new Date() : null,
        },
      });

      return tx.loanRepaymentPayment.findUnique({
        where: { id: payment.id },
      });
    });
  }
}
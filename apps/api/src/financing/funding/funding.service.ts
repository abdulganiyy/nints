// funding/funding.service.ts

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
  FUNDING_GATEWAY,
 type FundingGateway,
} from './interface/funding-gateway.interface';

import { randomUUID } from 'crypto';

@Injectable()
export class FundingService {
  constructor(
    private readonly prisma: PrismaService,

    @Inject(FUNDING_GATEWAY)
    private readonly gateway: FundingGateway,
  ) {}

  async fund(
    loanId: string,
    funderId: string,
  ) {
    const loan = await this.prisma.loan.findUnique({
      where: { id: loanId },
      include: {
        application: {
          include: {
            offer: true,
          },
        },
      },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    if (!this.isFunder(loan.application, funderId)) {
      throw new ForbiddenException();
    }

    if (loan.status !== 'PENDING_FUNDING') {
      throw new BadRequestException(
        'Loan is not awaiting funding',
      );
    }

    if (
      !loan.borrowerAcceptedAt ||
      !loan.funderAcceptedAt
    ) {
      throw new BadRequestException(
        'Both parties must accept the agreement first',
      );
    }

    const reference = `LOAN-FUND-${loan.id}`;

    const verification = await this.gateway.verifyFunderFunds({
      loanId: loan.id,
      funderId,
      amount: loan.principalAmount.toString(),
      currency: loan.currency,
      reference,
    });

    if (!verification.verified) {
      throw new BadRequestException(
        'Funder payment has not been verified',
      );
    }

    // This operation must be idempotent in the gateway.
    const disbursementReference = `LOAN-DISB-${loan.id}`;

    const result = await this.gateway.disburseToBorrower({
      loanId: loan.id,
      borrowerId: loan.borrowerId,
      amount: loan.principalAmount.toString(),
      currency: loan.currency,
      reference: disbursementReference,
    });

    if (!result.successful) {
      throw new BadRequestException(
        'Loan disbursement failed',
      );
    }

    // A conditional update prevents two concurrent requests
    // from activating/disbursing the same loan twice.
    const updated = await this.prisma.loan.updateMany({
      where: {
        id: loan.id,
        status: 'PENDING_FUNDING',
        disbursedAt: null,
      },
      data: {
        status: 'ACTIVE',
        disbursedAt: new Date(),
        dueDate: new Date(
          Date.now() + loan.tenureDays * 24 * 60 * 60 * 1000,
        ),
      },
    });

    if (updated.count !== 1) {
      throw new ConflictException(
        'Loan funding has already been processed',
      );
    }

    return {
      loanId: loan.id,
      status: 'ACTIVE',
      disbursedAt: new Date(),
      transactionId: result.transactionId,
    };
  }

  async getFundingStatus(
    loanId: string,
    userId: string,
  ) {
    const loan = await this.prisma.loan.findUnique({
      where: { id: loanId },
      include: {
        application: {
          include: {
            offer: true,
          },
        },
      },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    const borrower = loan.borrowerId === userId;
    const funder = this.isFunder(loan.application, userId);

    if (!borrower && !funder) {
      throw new ForbiddenException();
    }

    return {
      loanId: loan.id,
      status: loan.status,
      principalAmount: loan.principalAmount,
      disbursedAt: loan.disbursedAt,
    };
  }

  private isFunder(application: any, userId: string) {
    return application.offer?.lenderId === userId;
  }
}
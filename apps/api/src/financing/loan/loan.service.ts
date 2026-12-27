
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class LoanService {
  constructor(private readonly prisma: PrismaService) {}

  async findMyLoans(userId: string) {
    return this.prisma.loan.findMany({
      where: { borrowerId: userId },
      include: {
        application: true,
        repayments: {
          orderBy: { installmentNo: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(loanId: string, userId: string) {
    const loan = await this.prisma.loan.findUnique({
      where: { id: loanId },
      include: {
        application: true,
        repayments: true,
      },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    const isBorrower = loan.borrowerId === userId;

    const isFunder =
      loan.application.partnerId !== null ||
      loan.application.offerId !== null
        ? await this.isApplicationFunder(
            loan.application.id,
            userId,
          )
        : false;

    if (!isBorrower && !isFunder) {
      throw new BadRequestException('Access denied');
    }

    return loan;
  }

  private async isApplicationFunder(
    applicationId: string,
    userId: string,
  ) {
    const application =
      await this.prisma.loanApplication.findUnique({
        where: { id: applicationId },
        include: {
          offer: true,
        },
      });

    if (!application) return false;

    return (
      application.offer?.lenderId === userId ||
      application.partnerId === userId
    );
  }
}
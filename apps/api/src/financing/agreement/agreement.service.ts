import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreateAgreementDto } from './dto/create-agreement.dto';

@Injectable()
export class AgreementService {
  constructor(private readonly prisma: PrismaService) {}

  async createAgreement(
    loanId: string,
    authenticatedFunderId: string,
    dto: CreateAgreementDto,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const loan = await tx.loan.findUnique({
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

      const isFunder = this.isFunder(
        loan.application,
        authenticatedFunderId,
      );

      if (!isFunder) {
        throw new ForbiddenException();
      }

      if (loan.status !== 'PENDING_AGREEMENT') {
        throw new BadRequestException(
          'Agreement cannot be changed in this state',
        );
      }

      return tx.loan.update({
        where: { id: loanId },
        data: {
          agreementUrl: dto.agreementUrl,
          agreementVersion: dto.agreementVersion,
          borrowerAcceptedAt: null,
          funderAcceptedAt: null,
        },
      });
    });
  }

  async findAgreement(loanId: string, userId: string) {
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

    if (!loan.agreementUrl) {
      throw new NotFoundException('Agreement is not available');
    }

    return {
      loanId: loan.id,
      agreementUrl: loan.agreementUrl,
      agreementVersion: loan.agreementVersion,
      borrowerAcceptedAt: loan.borrowerAcceptedAt,
      funderAcceptedAt: loan.funderAcceptedAt,
    };
  }

  async acceptAsBorrower(loanId: string, borrowerId: string) {
    const loan = await this.prisma.loan.findUnique({
      where: { id: loanId },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    if (loan.borrowerId !== borrowerId) {
      throw new ForbiddenException();
    }

    if (
      loan.status !== 'PENDING_AGREEMENT' ||
      !loan.agreementUrl ||
      !loan.agreementVersion
    ) {
      throw new BadRequestException(
        'Agreement is not ready for acceptance',
      );
    }

    return this.prisma.loan.updateMany({
      where: {
        id: loanId,
        borrowerId,
        status: 'PENDING_AGREEMENT',
        borrowerAcceptedAt: null,
      },
      data: {
        borrowerAcceptedAt: new Date(),
      },
    });
  }

  async acceptAsFunder(loanId: string, funderId: string) {
    return this.prisma.$transaction(async (tx) => {
      const loan = await tx.loan.findUnique({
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

      if (
        loan.status !== 'PENDING_AGREEMENT' ||
        !loan.agreementUrl ||
        !loan.agreementVersion
      ) {
        throw new BadRequestException(
          'Agreement is not ready for acceptance',
        );
      }

      if (!loan.borrowerAcceptedAt) {
        throw new BadRequestException(
          'Borrower must accept the agreement first',
        );
      }

      return tx.loan.update({
        where: { id: loanId },
        data: {
          funderAcceptedAt: new Date(),
          status: 'PENDING_FUNDING',
        },
      });
    });
  }

  private isFunder(application: any, userId: string) {
    return application.offer?.lenderId === userId;
  }
}
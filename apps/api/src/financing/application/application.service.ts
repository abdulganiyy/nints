
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';

@Injectable()
export class ApplicationService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a direct borrower request.
  async createDirect(
    borrowerId: string,
    dto: CreateApplicationDto,
  ) {
    return this.prisma.loanApplication.create({
      data: {
        borrowerId,
        requestedAmount: dto.requestedAmount,
        financingType: dto.financingType,
        purpose: dto.purpose,
        description: dto.description,
        tenureDays: dto.tenureDays,

        source: 'DIRECT',
        visibility: 'PRIVATE',
        status: 'SUBMITTED',
        submittedAt: new Date(),
      },
    });
  }

  // Create a public borrower request.
  async createPublicRequest(
    borrowerId: string,
    dto: CreateApplicationDto,
  ) {
    return this.prisma.loanApplication.create({
      data: {
        borrowerId,
        requestedAmount: dto.requestedAmount,
        financingType: dto.financingType,
        purpose: dto.purpose,
        description: dto.description,
        tenureDays: dto.tenureDays,

        source: 'BORROWER_PUBLIC_REQUEST',
        visibility: 'VERIFIED_LENDERS',
        status: 'SUBMITTED',
        submittedAt: new Date(),
      },
    });
  }

  // Borrower sends a private request to a lender.
  async sendToLender(
    applicationId: string,
    borrowerId: string,
    lenderId: string,
  ) {
    const application =
      await this.prisma.loanApplication.findUnique({
        where: { id: applicationId },
      });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.borrowerId !== borrowerId) {
      throw new ForbiddenException();
    }

    if (application.status !== 'SUBMITTED') {
      throw new BadRequestException(
        'Application cannot be sent in its current state',
      );
    }

    if (application.offerId || application.partnerId) {
      throw new BadRequestException(
        'Application already has a funder',
      );
    }

    if (borrowerId === lenderId) {
      throw new BadRequestException(
        'You cannot send a financing request to yourself',
      );
    }

    const lender = await this.prisma.user.findFirst({
      where: {
        id: lenderId,
        deleted: false,
      },
    });

    if (!lender) {
      throw new NotFoundException('Lender not found');
    }

    return this.prisma.loanApplication.update({
      where: { id: applicationId },
      data: {
        targetLenderId: lenderId,
        source: 'DIRECT',
      },
    });
  }

  // List applications belonging to borrower.
  async findMyApplications(borrowerId: string) {
    return this.prisma.loanApplication.findMany({
      where: { borrowerId },
      include: {
        partner: true,
        offer: true,
        loan: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Get one application.
  async findOne(applicationId: string, userId: string) {
    const application =
      await this.prisma.loanApplication.findUnique({
        where: { id: applicationId },
        include: {
          borrower: true,
          partner: true,
          offer: true,
          lenderOffers: true,
          loan: true,
        },
      });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    const isBorrower = application.borrowerId === userId;
    const isTargetLender = application.targetLenderId === userId;
    const isOfferOwner = application.offer?.lenderId === userId;

    if (!isBorrower && !isTargetLender && !isOfferOwner) {
      throw new ForbiddenException();
    }

    return application;
  }

  // Lender views private requests addressed to them.
  async findRequestsForLender(lenderId: string) {
    return this.prisma.loanApplication.findMany({
      where: {
        targetLenderId: lenderId,
        status: 'SUBMITTED',
      },
      include: {
        borrower: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Lender accepts a private request.
  async acceptPrivateRequest(
    applicationId: string,
    lenderId: string,
  ) {
    const application =
      await this.prisma.loanApplication.findUnique({
        where: { id: applicationId },
      });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.targetLenderId !== lenderId) {
      throw new ForbiddenException();
    }

    if (application.status !== 'SUBMITTED') {
      throw new BadRequestException(
        'Application is not awaiting a lender response',
      );
    }

    // Acceptance should initiate negotiation/term approval.
    // It must NOT create or activate a loan yet.
    return this.prisma.loanApplication.update({
      where: { id: applicationId },
      data: {
        status: 'UNDER_REVIEW',
        reviewedAt: new Date(),
      },
    });
  }

  async rejectPrivateRequest(
    applicationId: string,
    lenderId: string,
    reason: string,
  ) {
    const application =
      await this.prisma.loanApplication.findUnique({
        where: { id: applicationId },
      });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.targetLenderId !== lenderId) {
      throw new ForbiddenException();
    }

    return this.prisma.loanApplication.update({
      where: { id: applicationId },
      data: {
        status: 'REJECTED',
        rejectionReason: reason,
        reviewedAt: new Date(),
      },
    });
  }

  async findPublicRequests() {
  return this.prisma.loanApplication.findMany({
    where: {
      source: 'BORROWER_PUBLIC_REQUEST',
      visibility: 'VERIFIED_LENDERS',
      status: 'SUBMITTED',
      targetLenderId: null,
      offerId: null,
      partnerId: null,
    },
    include: {
      borrower: {
        select: {
          id: true,
          fullname: true,
          profileImage: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}
}
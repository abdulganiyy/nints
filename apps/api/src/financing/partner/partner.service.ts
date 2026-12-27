// partners/partners.service.ts

import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreatePartnerApplicationDto } from './dto/create-partner-application.dto';
import { PartnerDecisionDto } from './dto/partner-decision.dto';
import { FinancingType } from '../../../generated/prisma';

@Injectable()
export class PartnerService {
  constructor(private readonly prisma: PrismaService) {}

  async findActivePartners() {
    return this.prisma.lendingPartner.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        name: true,
        type: true,
        status: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  async findPartner(partnerId: string) {
    const partner = await this.prisma.lendingPartner.findFirst({
      where: {
        id: partnerId,
        status: 'ACTIVE',
      },
    });

    if (!partner) {
      throw new NotFoundException('Financing partner not found');
    }

    return partner;
  }

  async createApplication(
    borrowerId: string,
    partnerId: string,
    dto: CreatePartnerApplicationDto,
  ) {
    const partner = await this.findPartner(partnerId);

    return this.prisma.loanApplication.create({
      data: {
        borrowerId,
        partnerId: partner.id,
        requestedAmount: dto.requestedAmount,
        purpose: dto.purpose,
        tenureDays: dto.tenureDays,
        source: 'DIRECT',
        visibility: 'PRIVATE',
        status: 'SUBMITTED',
        submittedAt: new Date(),
        financingType:FinancingType.MURABAHA
      },
    });
  }

  async findPartnerApplications(
    partnerId: string,
    authenticatedPartnerId: string,
  ) {
    this.assertPartnerAccess(partnerId, authenticatedPartnerId);

    return this.prisma.loanApplication.findMany({
      where: {
        partnerId,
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
      orderBy: { submittedAt: 'desc' },
    });
  }

  async approveApplication(
    partnerId: string,
    applicationId: string,
    authenticatedPartnerId: string,
    dto: PartnerDecisionDto,
  ) {
    this.assertPartnerAccess(partnerId, authenticatedPartnerId);

    return this.prisma.$transaction(async (tx) => {
      const application = await tx.loanApplication.findFirst({
        where: {
          id: applicationId,
          partnerId,
        },
      });

      if (!application) {
        throw new NotFoundException('Application not found');
      }

      if (!['SUBMITTED', 'UNDER_REVIEW'].includes(application.status)) {
        throw new BadRequestException(
          'Application cannot be approved in its current state',
        );
      }

      if (dto.approvedAmount > Number(application.requestedAmount)) {
        throw new BadRequestException(
          'Approved amount cannot exceed requested amount',
        );
      }

      if (
        application.financingType === 'QARD_HASAN' &&
        dto.proposedProfit !== 0
      ) {
        throw new BadRequestException(
          'Qard Hasan cannot have contractual profit',
        );
      }

      return tx.loanApplication.update({
        where: { id: applicationId },
        data: {
          approvedAmount: dto.approvedAmount,
          proposedProfit: dto.proposedProfit,
          tenureDays: dto.tenureDays,
          status: 'APPROVED',
          reviewedAt: new Date(),
        },
      });
    });
  }

  async rejectApplication(
    partnerId: string,
    applicationId: string,
    authenticatedPartnerId: string,
    reason: string,
  ) {
    this.assertPartnerAccess(partnerId, authenticatedPartnerId);

    const application = await this.prisma.loanApplication.findFirst({
      where: {
        id: applicationId,
        partnerId,
      },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (!['SUBMITTED', 'UNDER_REVIEW'].includes(application.status)) {
      throw new BadRequestException(
        'Application cannot be rejected in its current state',
      );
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

  private assertPartnerAccess(
    partnerId: string,
    authenticatedPartnerId: string,
  ) {
    if (partnerId !== authenticatedPartnerId) {
      throw new ForbiddenException('You cannot access this partner');
    }
  }
}
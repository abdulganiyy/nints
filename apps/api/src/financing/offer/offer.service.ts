import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreateOfferDto } from './dto/create-offer.dto';

@Injectable()
export class OfferService {
  constructor(private readonly prisma: PrismaService) {}

  async create(lenderId: string, dto: CreateOfferDto) {
    if (dto.minAmount && dto.maxAmount &&
        dto.minAmount > dto.maxAmount) {
      throw new BadRequestException(
        'Minimum amount cannot exceed maximum amount',
      );
    }

    if (dto.financingType === 'QARD_HASAN' && dto.profitAmount !== 0) {
      throw new BadRequestException(
        'Qard Hasan must not have contractual profit',
      );
    }

    return this.prisma.lendingOffer.create({
      data: {
        lenderId,
        title: dto.title,
        description: dto.description,
        financingType: dto.financingType,
        amount: dto.amount,
        minAmount: dto.minAmount,
        maxAmount: dto.maxAmount,
        tenureDays: dto.tenureDays,
        profitAmount: dto.profitAmount,
        visibility: dto.visibility,
        status: 'DRAFT',
      },
    });
  }

  async findPublicOffers() {
    return this.prisma.lendingOffer.findMany({
      where: {
        visibility: 'PUBLIC',
        status: 'PUBLISHED',
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
      include: {
        lender: {
          select: {
            id: true,
            fullname: true,
            profileImage: true,
          },
        },
      },
      orderBy: { publishedAt: 'desc' },
    });
  }

  async findMyOffers(lenderId: string) {
    return this.prisma.lendingOffer.findMany({
      where: { lenderId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(offerId: string) {
    const offer = await this.prisma.lendingOffer.findUnique({
      where: { id: offerId },
      include: {
        lender: {
          select: {
            id: true,
            fullname: true,
            profileImage: true,
          },
        },
      },
    });

    if (!offer) {
      throw new NotFoundException('Offer not found');
    }

    return offer;
  }

  async publish(offerId: string, lenderId: string) {
    const offer = await this.getOwnedOffer(offerId, lenderId);

    if (offer.status !== 'DRAFT') {
      throw new BadRequestException(
        'Only draft offers can be published',
      );
    }

    return this.prisma.lendingOffer.update({
      where: { id: offerId },
      data: {
        status: 'PUBLISHED',
        publishedAt: new Date(),
      },
    });
  }

  async pause(offerId: string, lenderId: string) {
    const offer = await this.getOwnedOffer(offerId, lenderId);

    if (offer.status !== 'PUBLISHED') {
      throw new BadRequestException('Offer is not published');
    }

    return this.prisma.lendingOffer.update({
      where: { id: offerId },
      data: { status: 'PAUSED' },
    });
  }

  async close(offerId: string, lenderId: string) {
    await this.getOwnedOffer(offerId, lenderId);

    return this.prisma.lendingOffer.update({
      where: { id: offerId },
      data: { status: 'CLOSED' },
    });
  }

  async getOwnedOffer(offerId: string, lenderId: string) {
    const offer = await this.prisma.lendingOffer.findUnique({
      where: { id: offerId },
    });

    if (!offer) {
      throw new NotFoundException('Offer not found');
    }

    if (offer.lenderId !== lenderId) {
      throw new ForbiddenException();
    }

    return offer;
  }

  async respondToPublicRequest(
    lenderId: string,
    applicationId: string,
    dto: CreateOfferDto,
  ) {
    const application =
      await this.prisma.loanApplication.findUnique({
        where: { id: applicationId },
      });

    if (!application ||
        application.source !== 'BORROWER_PUBLIC_REQUEST' ||
        application.visibility !== 'VERIFIED_LENDERS' ||
        application.status !== 'SUBMITTED') {
      throw new NotFoundException(
        'Public financing request not found',
      );
    }

    if (application.borrowerId === lenderId) {
      throw new BadRequestException(
        'You cannot respond to your own request',
      );
    }

    return this.prisma.lendingOffer.create({
      data: {
        lenderId,
        title: dto.title,
        description: dto.description,
        financingType: dto.financingType,
        amount: dto.amount,
        minAmount: dto.minAmount,
        maxAmount: dto.maxAmount,
        tenureDays: dto.tenureDays,
        profitAmount: dto.profitAmount,
        visibility: 'PRIVATE',
        status: 'PUBLISHED',
        publishedAt: new Date(),
        targetApplicationId: applicationId,
      },
    });
  }

  async getResponses(applicationId: string) {
    return this.prisma.lendingOffer.findMany({
      where: {
        targetApplicationId: applicationId,
        status: 'PUBLISHED',
      },
      include: {
        lender: {
          select: {
            id: true,
            fullname: true,
            profileImage: true,
          },
        },
      },
    });
  }
}
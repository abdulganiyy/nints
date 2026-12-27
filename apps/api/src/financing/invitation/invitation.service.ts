import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class InvitationService {
  constructor(private readonly prisma: PrismaService) {}

  // Lender invites a borrower to a private offer using their email.
  async create(
    lenderId: string,
    offerId: string,
    borroweEmail: string,
    message?: string,
  ) {
    const offer = await this.prisma.lendingOffer.findUnique({
      where: { id: offerId },
    });

    if (!offer) {
      throw new NotFoundException('Offer not found');
    }

    if (offer.lenderId !== lenderId) {
      throw new ForbiddenException();
    }

    if (offer.visibility !== 'PRIVATE' || offer.status !== 'PUBLISHED') {
      throw new BadRequestException(
        'Only published private offers can invite borrowers',
      );
    }

    const normalizedEmail = borroweEmail.trim().toLowerCase();

    const applicant = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!applicant) {
      throw new NotFoundException(
        'No user found with the provided email address',
      );
    }

    if (applicant.id === lenderId) {
      throw new BadRequestException('You cannot invite yourself');
    }

    return this.prisma.lendingInvitation.create({
      data: {
        offerId,
        lenderId,
        applicantId: applicant.id,
        message,
      },
    });
  }

  async getInvitation(id:string){
      return this.prisma.lendingInvitation.findFirst({
      where: { id },
      include: {
        offer: true,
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

  async received(applicantId: string) {
    return this.prisma.lendingInvitation.findMany({
      where: { applicantId },
      include: {
        offer: true,
        lender: {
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

  async sent(lenderId: string) {
    return this.prisma.lendingInvitation.findMany({
      where: { lenderId },
      include: {
        offer: true,
        applicant: {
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

  async respond(invitationId: string, applicantId: string, accepted: boolean) {
    const invitation = await this.prisma.lendingInvitation.findUnique({
      where: { id: invitationId },
      include: { offer: true },
    });

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    if (invitation.applicantId !== applicantId) {
      throw new ForbiddenException();
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('Invitation has already been responded to');
    }

    const updated = await this.prisma.lendingInvitation.update({
      where: { id: invitationId },
      data: {
        status: accepted ? 'ACCEPTED' : 'DECLINED',
        respondedAt: new Date(),
      },
    });

    if (!accepted) return updated;

    // Acceptance starts the application process.
    const application = await this.prisma.loanApplication.create({
      data: {
        borrowerId: applicantId,
        offerId: invitation.offerId,
        invitationId: invitation.id,
        source: 'PRIVATE_INVITATION',
        visibility: 'PRIVATE',
        requestedAmount: invitation.offer.amount,
        financingType: invitation.offer.financingType,
        tenureDays: invitation.offer.tenureDays,
        status: 'SUBMITTED',
        submittedAt: new Date(),
      },
    });

    return { invitation: updated, application };
  }
}

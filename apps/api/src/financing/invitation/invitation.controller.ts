import { Controller, Post, Get, Param, Body, UseGuards } from '@nestjs/common';

import { InvitationService } from './invitation.service';
import { GetUser } from '../../common/decorators/get-user.decorator';
import { JwtGuard } from '../../common/guards/jwt.guard';

@Controller('lending')
@UseGuards(JwtGuard)
export class InvitationController {
  constructor(private readonly invitationService: InvitationService) {}

  @Post('offer/:offerId/invitation')
  async create(
    @Param('offerId') offerId: string,
    @GetUser('userId') lenderId: string,
    @Body()
    body: {
      borrowerEmail: string;
      message?: string;
    },
  ) {
    const invitation = await this.invitationService.create(
      lenderId,
      offerId,
      body.borrowerEmail,
      body.message,
    );

    return invitation;
  }

  @Get('invitations/received')
  received(@GetUser('userId') userId: string) {
    return this.invitationService.received(userId);
  }

  @Get('invitations/sent')
  sent(@GetUser('userId') userId: string) {
    return this.invitationService.sent(userId);
  }

  @Get('invitations/:id')
  getInvitation(@Param('id') id: string) {
    return this.invitationService.getInvitation(id);
  }

  @Post('invitations/:id/accept')
  accept(@Param('id') id: string, @GetUser('userId') userId: string) {
    return this.invitationService.respond(id, userId, true);
  }

  @Post('invitations/:id/decline')
  decline(@Param('id') id: string, @GetUser('userId') userId: string) {
    return this.invitationService.respond(id, userId, false);
  }
}

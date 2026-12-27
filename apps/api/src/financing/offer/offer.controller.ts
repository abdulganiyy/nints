// offers/offers.controller.ts

import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';

import { OfferService } from './offer.service';
import { CreateOfferDto } from './dto/create-offer.dto';
import { GetUser } from '../../common/decorators/get-user.decorator';
import { JwtGuard } from '../../common/guards/jwt.guard';

@Controller('lending')
@UseGuards(JwtGuard)
export class OfferController {
  constructor(private readonly offerService: OfferService) {}

  @Post('offer')
  create(
    @GetUser('userId') userId: string,
    @Body() dto: CreateOfferDto,
  ) {
    return this.offerService.create(userId, dto);
  }

  @Get('offer')
  findPublicOffers() {
    return this.offerService.findPublicOffers();
  }

  @Get('my/offer')
  findMyOffers(@GetUser('userId') userId: string) {
    return this.offerService.findMyOffers(userId);
  }

  @Get('offer/:id')
  findOne(@Param('id') id: string) {
    return this.offerService.findOne(id);
  }

  @Post('offer/:id/publish')
  publish(
    @Param('id') id: string,
    @GetUser('userId') userId: string,
  ) {
    return this.offerService.publish(id, userId);
  }

  @Post('offer/:id/pause')
  pause(
    @Param('id') id: string,
    @GetUser('userId') userId: string,
  ) {
    return this.offerService.pause(id, userId);
  }

  @Post('offer/:id/close')
  close(
    @Param('id') id: string,
    @GetUser('userId') userId: string,
  ) {
    return this.offerService.close(id, userId);
  }

  @Post('application/:applicationId/response')
  respondToRequest(
    @Param('applicationId') applicationId: string,
    @GetUser('userId') userId: string,
    @Body() dto: CreateOfferDto,
  ) {
    return this.offerService.respondToPublicRequest(
      userId,
      applicationId,
      dto,
    );
  }

  @Get('application/:applicationId/response')
  getResponses(
    @Param('applicationId') applicationId: string,
  ) {
    return this.offerService.getResponses(applicationId);
  }
}
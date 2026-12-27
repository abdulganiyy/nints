// partners/partners.controller.ts

import {
  Controller,
  Get,
  Post,
  Param,
  Body,
} from '@nestjs/common';

import { PartnerService } from './partner.service';
import { CreatePartnerApplicationDto } from './dto/create-partner-application.dto';
import { PartnerDecisionDto } from './dto/partner-decision.dto';
import { GetUser } from '../../common/decorators/get-user.decorator';
// import { CurrentPartner } from '../../../common/decorators/current-partner.decorator';
import { GetPartner } from '../../common/decorators/get-partner.decorator';

@Controller('lending/partners')
export class PartnerController {
  constructor(private readonly service: PartnerService) {}

  @Get()
  findAll() {
    return this.service.findActivePartners();
  }

  @Get(':partnerId')
  findOne(@Param('partnerId') partnerId: string) {
    return this.service.findPartner(partnerId);
  }

  @Post(':partnerId/applications')
  createApplication(
    @Param('partnerId') partnerId: string,
    @GetUser('id') borrowerId: string,
    @Body() dto: CreatePartnerApplicationDto,
  ) {
    return this.service.createApplication(
      borrowerId,
      partnerId,
      dto,
    );
  }

  @Get(':partnerId/applications')
  findApplications(
    @Param('partnerId') partnerId: string,
    @GetPartner('id') authenticatedPartnerId: string,
  ) {
    return this.service.findPartnerApplications(
      partnerId,
      authenticatedPartnerId,
    );
  }

  @Post(':partnerId/applications/:applicationId/approve')
  approve(
    @Param('partnerId') partnerId: string,
    @Param('applicationId') applicationId: string,
    @GetPartner('id') authenticatedPartnerId: string,
    @Body() dto: PartnerDecisionDto,
  ) {
    return this.service.approveApplication(
      partnerId,
      applicationId,
      authenticatedPartnerId,
      dto,
    );
  }

  @Post(':partnerId/applications/:applicationId/reject')
  reject(
    @Param('partnerId') partnerId: string,
    @Param('applicationId') applicationId: string,
    @GetPartner('id') authenticatedPartnerId: string,
    @Body('reason') reason: string,
  ) {
    return this.service.rejectApplication(
      partnerId,
      applicationId,
      authenticatedPartnerId,
      reason,
    );
  }
}
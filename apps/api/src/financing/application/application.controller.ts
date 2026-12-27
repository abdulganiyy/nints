
import {
  Controller,
  Post,
  Get,
  Param,
  Body,
} from '@nestjs/common';

import { ApplicationService } from './application.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { SelectLenderDto } from './dto/select-lender.dto';

import { GetUser } from '../../common/decorators/get-user.decorator';

@Controller('loan-application')
export class ApplicationController {
  constructor(
    private readonly applicationService: ApplicationService,
  ) {}

  @Post('direct')
  createDirect(
    @GetUser('id') userId: string,
    @Body() dto: CreateApplicationDto,
  ) {
    return this.applicationService.createDirect(userId, dto);
  }

  @Post('public-requests')
  createPublicRequest(
    @GetUser('id') userId: string,
    @Body() dto: CreateApplicationDto,
  ) {
    return this.applicationService.createPublicRequest(userId, dto);
  }

  @Post(':id/send-to-lender')
  sendToLender(
    @Param('id') applicationId: string,
    @GetUser('id') userId: string,
    @Body() dto: SelectLenderDto,
  ) {
    return this.applicationService.sendToLender(
      applicationId,
      userId,
      dto.lenderId,
    );
  }

  @Get('my')
  findMyApplications(
    @GetUser('id') userId: string,
  ) {
    return this.applicationService.findMyApplications(userId);
  }

  @Get('public-requests')
  findPublicRequests() {
    return this.applicationService.findPublicRequests();
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @GetUser('id') userId: string,
  ) {
    return this.applicationService.findOne(id, userId);
  }

  @Get('lender/requests')
  findRequestsForLender(
    @GetUser('id') userId: string,
  ) {
    return this.applicationService.findRequestsForLender(userId);
  }

  @Post(':id/accept-request')
  acceptPrivateRequest(
    @Param('id') id: string,
    @GetUser('id') userId: string,
  ) {
    return this.applicationService.acceptPrivateRequest(id, userId);
  }

  @Post(':id/reject-request')
  rejectPrivateRequest(
    @Param('id') id: string,
    @GetUser('id') userId: string,
    @Body('reason') reason: string,
  ) {
    return this.applicationService.rejectPrivateRequest(
      id,
      userId,
      reason,
    );
  }
}
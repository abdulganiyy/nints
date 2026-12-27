// agreements/agreements.controller.ts

import {
  Controller,
  Get,
  Post,
  Param,
  Body,
} from '@nestjs/common';

import { AgreementService } from './agreement.service';
import { CreateAgreementDto } from './dto/create-agreement.dto';
import { GetUser } from '../../common/decorators/get-user.decorator';

@Controller('loans/:loanId/agreement')
export class AgreementController {
  constructor(private readonly service: AgreementService) {}

  @Post()
  create(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
    @Body() dto: CreateAgreementDto,
  ) {
    return this.service.createAgreement(loanId, userId, dto);
  }

  @Get()
  find(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
  ) {
    return this.service.findAgreement(loanId, userId);
  }

  @Post('accept/borrower')
  acceptAsBorrower(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
  ) {
    return this.service.acceptAsBorrower(loanId, userId);
  }

  @Post('accept/funder')
  acceptAsFunder(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
  ) {
    return this.service.acceptAsFunder(loanId, userId);
  }
}
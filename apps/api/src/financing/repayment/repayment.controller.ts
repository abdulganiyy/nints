import {
  Controller,
  Get,
  Post,
  Param,
  Body,
} from '@nestjs/common';

import { RepaymentService } from './repayment.service';
import { CreateRepaymentDto } from './dto/create-repayment.dto';
import { GetUser } from '../../common/decorators/get-user.decorator';

@Controller('loans/:loanId/repayments')
export class RepaymentController {
  constructor(private readonly service: RepaymentService) {}

  @Get()
  findAll(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
  ) {
    return this.service.findLoanRepayments(loanId, userId);
  }

  @Get(':repaymentId')
  findOne(
    @Param('repaymentId') repaymentId: string,
    @GetUser('id') userId: string,
  ) {
    return this.service.findOne(repaymentId, userId);
  }

  @Post(':repaymentId/pay')
  initiate(
    @Param('repaymentId') repaymentId: string,
    @GetUser('id') userId: string,
    @Body() dto: CreateRepaymentDto,
  ) {
    return this.service.initiate(
      repaymentId,
      userId,
      dto.amount,
    );
  }
}
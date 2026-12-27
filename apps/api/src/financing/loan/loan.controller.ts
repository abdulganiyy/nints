// loans/loans.controller.ts

import {
  Controller,
  Get,
  Param,
} from '@nestjs/common';

import { LoanService } from './loan.service';
import { GetUser } from '../../common/decorators/get-user.decorator';

@Controller('loans')
export class LoanController {
  constructor(private readonly loanService: LoanService) {}

  @Get('my')
  findMyLoans(@GetUser('id') userId: string) {
    return this.loanService.findMyLoans(userId);
  }

  @Get(':loanId')
  findOne(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
  ) {
    return this.loanService.findOne(loanId, userId);
  }
}
// credit/credit.controller.ts

import {
  Controller,
  Get,
  Post,
} from '@nestjs/common';

import { CreditService } from './credit.service';
import { GetUser } from '../../common/decorators/get-user.decorator';

@Controller('credit')
export class CreditController {
  constructor(private readonly service: CreditService) {}

  @Get('profile')
  findProfile(@GetUser('id') userId: string) {
    return this.service.findProfile(userId);
  }

  @Get('score')
  getScore(@GetUser('id') userId: string) {
    return this.service.getScore(userId);
  }

  @Get('history')
  getHistory(@GetUser('id') userId: string) {
    return this.service.getHistory(userId);
  }

  @Get('eligibility')
  checkEligibility(@GetUser('id') userId: string) {
    return this.service.checkEligibility(userId);
  }

  // Restrict this endpoint to an authorized internal service
  // or administrator, not an ordinary borrower.
  @Post('recalculate')
  recalculate(@GetUser('id') userId: string) {
    return this.service.recalculate(userId);
  }
}
import {
  Controller,
  Post,
  Get,
  Param,
} from '@nestjs/common';

import { FundingService } from './funding.service';
import { GetUser } from '../../common/decorators/get-user.decorator';

@Controller('loans/:loanId')
export class FundingController {
  constructor(private readonly service: FundingService) {}

  @Post('fund')
  fund(
    @Param('loanId') loanId: string,
    @GetUser('id') funderId: string,
  ) {
    return this.service.fund(loanId, funderId);
  }

  @Get('funding-status')
  status(
    @Param('loanId') loanId: string,
    @GetUser('id') userId: string,
  ) {
    return this.service.getFundingStatus(loanId, userId);
  }
}
import { Module } from '@nestjs/common';

import { FundingController } from './funding.controller';
import { FundingService } from './funding.service';

@Module({
  controllers: [FundingController],
  providers: [
    FundingService,
    {
      provide: 'FUNDING_GATEWAY',
      useValue:{},
    },
    // Register the real FundingGateway implementation here.
  ],
  exports: [FundingService],
})
export class FundingModule {}
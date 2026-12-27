import { Module } from '@nestjs/common';

import { CreditController } from './credit.controller';
import { CreditService } from './credit.service';
import { CreditScoringService } from './credit-scoring.service';
import { CreditDataAggregationService } from './credit-data-aggregation.service';

@Module({
  controllers: [CreditController],
  providers: [
    CreditService,
    CreditScoringService,
    CreditDataAggregationService
  ],
  exports: [
    CreditService,
    CreditScoringService,
    CreditDataAggregationService
  ],
})
export class CreditModule {}
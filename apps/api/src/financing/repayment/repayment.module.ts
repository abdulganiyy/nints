// repayments/repayments.module.ts

import { Module } from '@nestjs/common';

import { RepaymentController } from './repayment.controller';
import { RepaymentService } from './repayment.service';

@Module({
  controllers: [RepaymentController],
  providers: [
    RepaymentService,
    {
      provide: 'REPAYMENT_GATEWAY',
      useValue:{},
    },
    // Register the real REPAYMENT_GATEWAY provider here.
  ],
  exports: [RepaymentService],
})
export class RepaymentModule {}
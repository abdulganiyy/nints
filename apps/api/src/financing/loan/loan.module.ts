import { Module } from '@nestjs/common';

import { LoanController } from './loan.controller';
import { LoanService } from './loan.service';
import { LoanCreationService } from './loan-creation.service';

@Module({
  controllers: [LoanController],
  providers: [LoanService,LoanCreationService],
  exports: [LoanService,LoanCreationService],
})
export class LoanModule {}
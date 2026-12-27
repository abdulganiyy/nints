import { Module } from '@nestjs/common';

import { ApplicationModule } from './application/application.module';
import { OfferModule } from './offer/offer.module';
import { InvitationModule } from './invitation/invitation.module';
import { PartnerModule } from './partner/partner.module';
import { LoanModule } from './loan/loan.module';
import { AgreementModule } from './agreement/agreement.module';
import { FundingModule } from './funding/funding.module';
import { RepaymentModule } from './repayment/repayment.module';
import { CreditModule } from './credit/credit.module';

@Module({
  imports: [
    ApplicationModule,
    OfferModule,
    InvitationModule,
    PartnerModule,
    LoanModule,
    AgreementModule,
    FundingModule,
    RepaymentModule,
    CreditModule,
  ],
})
export class FinancingModule {}
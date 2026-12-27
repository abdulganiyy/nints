export type FunderType = 'P2P' | 'PARTNER';

export type OfferStatus =
  | 'DRAFT'
  | 'PENDING_INVITATION'
  | 'INVITED'
  | 'ACCEPTED'
  | 'DECLINED'
  | 'WITHDRAWN'
  | 'EXPIRED';

export type InvitationStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'DECLINED'
  | 'EXPIRED'
  | 'CANCELLED';

export type RepaymentFrequency =
  | 'WEEKLY'
  | 'BIWEEKLY'
  | 'MONTHLY';

export type FinancingType =
  | 'MURABAHA'
  | 'QARD_HASAN'
  | 'OTHER'; // Replace with your actual Prisma enum values

export type OfferVisibility = 'PUBLIC' | 'PRIVATE';

export interface CreateOfferDto {
  title: string;
  description?: string;
  financingType: FinancingType;
  amount: number;
  minAmount?: number;
  maxAmount?: number;
  tenureDays: number;
  profitAmount: number;
  visibility: OfferVisibility;
}

export interface InviteBorrowerDto {
  borrowerEmail?: string;
  borrowerPhone?: string;
  borrowerId?: string;
}

export interface Offer {
  id: string;
   title: string;
  description?: string;
  financingType: FinancingType;
  amount: number;
  minAmount?: number;
  maxAmount?: number;
  tenureDays: number;
  profitAmount: number;
//   funderId: string;
//   funderType: FunderType;
//   amount: number;
//   durationDays: number;
//   repaymentFrequency: RepaymentFrequency;
//   numberOfInstallments: number;
//   totalPayable: number;
//   fees: number;
//   terms: string;
  status: OfferStatus;
  createdAt: string;
  expiresAt?: string;
visibility: OfferVisibility;

}

export interface LoanInvitation {
  id: string;
  offerId: string;
  borrowerId?: string;
  borrowerEmail?: string;
  borrowerPhone?: string;
  status: InvitationStatus;
  createdAt: string;
  offer: Offer;
}
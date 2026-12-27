// funding/interfaces/funding-gateway.interface.ts

export const FUNDING_GATEWAY = 'FUNDING_GATEWAY';

export interface FundingGateway {
  verifyFunderFunds(input: {
    loanId: string;
    funderId: string;
    amount: string;
    currency: string;
    reference: string;
  }): Promise<{
    verified: boolean;
    providerReference?: string;
  }>;

  disburseToBorrower(input: {
    loanId: string;
    borrowerId: string;
    amount: string;
    currency: string;
    reference: string;
  }): Promise<{
    successful: boolean;
    transactionId: string;
  }>;
}
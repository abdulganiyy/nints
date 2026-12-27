export const REPAYMENT_GATEWAY = 'REPAYMENT_GATEWAY';

export interface RepaymentGateway {
  initiate(input: {
    reference: string;
    amount: string;
    currency: string;
    borrowerId: string;
    loanId: string;
  }): Promise<{
    providerReference?: string;
    authorizationUrl?: string;
  }>;

  verify(reference: string): Promise<{
    successful: boolean;
    providerReference?: string;
    transactionId?: string;
  }>;
}
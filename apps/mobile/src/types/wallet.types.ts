

export interface VirtualAccount {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface Wallet {
  balance: string | number;
  currency: string;
  virtualAccount:VirtualAccount;
}

type LedgerDirection = "DEBIT" | "CREDIT";


export interface Transaction {
  id: string;
  reference: string;
  type: string;
  description?: string;
  amount: string | number;
  status: "SUCCESS" | "PENDING" | "FAILED";
  createdAt: string;
    ledgerEntries: {
    amount: string | number;
    direction: LedgerDirection;
    balanceBefore?: string | number | null;
    balanceAfter?: string | number | null;
  }[];
}

export interface TransactionResponse {
  data: Transaction[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}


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


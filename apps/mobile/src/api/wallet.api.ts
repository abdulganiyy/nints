import { api } from "./axios";
import {
  Wallet,
  TransactionResponse,
  Transaction,
} from "../types/wallet.types"

export const walletApi = {
  getMyWallet: async (): Promise<Wallet> => {
    const response = await api.get("/wallet");

    return response.data;
  },
};

export const transactionApi = {
  getRecentTransactions: async (
    limit = 5
  ): Promise<Transaction[]> => {
    const response = await api.get("/transaction", {
      params: {
        page: 1,
        limit,
      },
    });

    return response.data;
  },
};
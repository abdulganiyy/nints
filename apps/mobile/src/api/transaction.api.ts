import { api } from "../api/axios";
import { Transaction, TransactionResponse } from "../types/transaction.types";

export interface GetTransactionsParams {
  page?: number;
  limit?: number;
}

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
  async getTransactions(
    params: GetTransactionsParams = {},
  ): Promise<TransactionResponse> {
    const response = await api.get("/transaction", {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 50,
      },
    });

    // Supports either { data: [...] } or { transactions: [...] }
    const result = response.data;

    const transactions: Transaction[] = Array.isArray(result)
      ? result
      : Array.isArray(result.data)
        ? result.data
        : Array.isArray(result.transactions)
          ? result.transactions
          : [];

    return {
      data: transactions,
      meta: {
        total: result.total,
        page: result.page,
        limit: result.limit,
      },
    };
  },
};

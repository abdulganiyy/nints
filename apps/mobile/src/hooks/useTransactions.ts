import { useQuery } from "@tanstack/react-query";
import { GetTransactionsParams, transactionApi } from "@/api/transaction.api";

export const transactionKeys = {
  all: ["transactions"] as const,
  lists: () => [...transactionKeys.all, "list"] as const,
  list: (params: GetTransactionsParams) =>
    [...transactionKeys.lists(), params] as const,
  recent: (limit: number) =>
    [...transactionKeys.lists(), "recent", limit] as const,
};

export function useTransactions(params: GetTransactionsParams = {}) {
  return useQuery({
    queryKey: transactionKeys.list(params),
    queryFn: () => transactionApi.getTransactions(params),
    staleTime: 1000 * 60 * 2,
  });
}

export const useRecentTransactions = (limit = 5) => {
  return useQuery({
    queryKey: transactionKeys.recent(limit),
    queryFn: () => transactionApi.getRecentTransactions(limit),
    staleTime: 30 * 1000,
    refetchOnMount: "always",
  });
};

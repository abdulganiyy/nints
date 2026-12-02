import { useQuery } from "@tanstack/react-query";
import { transactionApi } from "../api/wallet.api";

export const transactionKeys = {
  all: ["transactions"] as const,
  lists: () => [...transactionKeys.all, "list"] as const,
  recent: (limit: number) =>
    [...transactionKeys.lists(), "recent", limit] as const,
};

export const useRecentTransactions = (limit = 5) => {
  return useQuery({
    queryKey: transactionKeys.recent(limit),
    queryFn: () => transactionApi.getRecentTransactions(limit),
    staleTime: 30 * 1000,
    refetchOnMount: "always",
  });
};
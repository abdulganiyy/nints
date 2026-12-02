import { useQuery } from "@tanstack/react-query";
import { walletApi } from "../api/wallet.api";

export const walletKeys = {
  all: ["wallet"] as const,
  mine: () => [...walletKeys.all, "mine"] as const,
};

export const useWallet = () => {
  return useQuery({
    queryKey: walletKeys.mine(),
    queryFn: walletApi.getMyWallet,
    staleTime: 30 * 1000,
    refetchOnMount: "always",
  });
};
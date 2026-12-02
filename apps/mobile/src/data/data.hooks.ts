import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dataApi } from "./data.api";

export const dataKeys = {
  all: ["data"] as const,
  plans: (network: string) =>
    [...dataKeys.all, "plans", network] as const,
};

export const useDataPlans = (network: string) => {
  return useQuery({
    queryKey: dataKeys.plans(network),
    queryFn: () => dataApi.getPlans(network),
    enabled: !!network,
    staleTime: 5 * 60 * 1000,
  });
};

export const usePurchaseData = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: dataApi.purchase,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wallet"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] }),
      ]);
    },
  });
};
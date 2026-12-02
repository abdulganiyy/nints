import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { electricityApi } from "./electricity.api";

export const electricityKeys = {
  all: ["electricity"] as const,
  plans: () =>
    [...electricityKeys.all, "plans"] as const,
};

export const useElectricityPlans = () => {
  return useQuery({
    queryKey: electricityKeys.plans(),
    queryFn: () => electricityApi.getPlans(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useValidateMeter = () => {
  return useMutation({
    mutationFn: electricityApi.validateMeter,
  });
};

export const usePurchaseElectricity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: electricityApi.purchase,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wallet"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] }),
      ]);
    },
  });
};
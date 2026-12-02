import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { cableTvApi } from "./cable-tv.api";

export const cableTvKeys = {
  all: ["cable-tv"] as const,

  packages: () =>
    [...cableTvKeys.all, "packages"] as const,
};

export const useCablePackages = () => {
  return useQuery({
    queryKey: cableTvKeys.packages(),
    queryFn: () => cableTvApi.getPackages(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useValidateSmartcard = () => {
  return useMutation({
    mutationFn: cableTvApi.validateSmartcard,
  });
};

export const usePurchaseCableTv = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cableTvApi.purchase,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wallet"] }),
        queryClient.invalidateQueries({ queryKey: ["transactions"] }),
      ]);
    },
  });
};
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { airtimeApi } from "./airtime.api";

export const usePurchaseAirtime = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: airtimeApi.purchase,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["wallet"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["transactions"],
        }),
      ]);
    },
  });
};
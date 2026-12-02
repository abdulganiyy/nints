import { api } from "@/api/axios";
import {
  DataPlan,
  DataPurchaseDto,
  DataPurchaseResponse,
} from "./data.types";

export const dataApi = {
  getPlans: async (
    network: string
  ): Promise<DataPlan[]> => {
    const { data } = await api.get("vtu/dataplan", {
      params: { network },
    });

    return data.data ?? data;
  },

  purchase: async (
    payload: DataPurchaseDto
  ): Promise<DataPurchaseResponse> => {
    const { data } = await api.post(
      "vtu/data",
      payload
    );

    return data.data ?? data;
  },
};
import { api } from "@/api/axios";

import {
  ValidateMeterDto,
  ValidateMeterResponse,
  ElectricityPurchaseDto,
  ElectricityPurchaseResponse,
  ElectricityPlan,
} from "./electricity.types";

export const electricityApi = {
  validateMeter: async (
    payload: ValidateMeterDto,
  ): Promise<ValidateMeterResponse> => {
    const { data } = await api.get("/vtu/meter/verify",{
      params: payload,
    });
    return data.data ?? data;
  },

  purchase: async (
    payload: ElectricityPurchaseDto,
  ): Promise<ElectricityPurchaseResponse> => {

   
    const { data } = await api.post("/vtu/electricity", payload);

    return data.data ?? data;
  },

  getPlans: async (): Promise<ElectricityPlan[]> => {
    const { data } = await api.get("/vtu/electricityplan");

    return data.data ?? data;
  },
};

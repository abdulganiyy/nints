import { api } from "@/api/axios";
import {
  CablePackage,
  ValidateSmartcardDto,
  ValidateSmartcardResponse,
  CablePurchaseDto,
  CablePurchaseResponse,
} from "./cable-tv.types";

export const cableTvApi = {
  getPackages: async (
   
  ): Promise<CablePackage[]> => {
    const { data } = await api.get("/vtu/cableplan");


    return data.data ?? data;
  },

  validateSmartcard: async (
    payload: ValidateSmartcardDto
  ): Promise<ValidateSmartcardResponse> => {
    const { data } = await api.post(
      "/vtu/iuc/verify",
      payload
    );

    return data.data ?? data;
  },

  purchase: async (
    payload: CablePurchaseDto
  ): Promise<CablePurchaseResponse> => {
    const { data } = await api.post(
      "/vtu/cable",
      payload
    );

    return data.data ?? data;
  },
};
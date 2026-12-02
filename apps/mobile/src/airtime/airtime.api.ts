import { api } from "@/api/axios";
import {
  AirtimePurchaseDto,
  AirtimePurchaseResponse,
} from "./airtime.types";

export const airtimeApi = {
  purchase: async (
    payload: AirtimePurchaseDto
  ): Promise<AirtimePurchaseResponse> => {
    const { data } = await api.post(
      "/vtu/airtime",
      payload
    );

    return data.data ?? data;
  },
};
import { api } from "./axios";
import { Wallet } from "@/types/wallet.types";


export const walletApi = {
  getMyWallet: async (): Promise<Wallet> => {
    const response = await api.get("/wallet");

    return response.data;
  },
};
export type AirtimeNetwork =
  | "MTN"
  | "AIRTEL"
  | "GLO"
  | "NINEMOBILE";

export interface AirtimePurchaseDto {
  network: AirtimeNetwork;
  phoneNumber: string;
  amount: number;
}

export interface AirtimePurchaseResponse {
  id: string;
  reference: string;
  status: "SUCCESS" | "PENDING" | "FAILED";
  amount: number;
  phoneNumber: string;
  network: AirtimeNetwork;
}
export type DataNetwork =
  | "MTN"
  | "AIRTEL"
  | "GLO"
  | "9MOBILE";

export interface DataPlan {
  code: string;
  name: string;
  amount: number;
  validity: string;
  description?: string;
  label:string;
    plan_code: string;

}

export interface DataPlansResponse {
  data: DataPlan[];
}

export interface DataPurchaseDto {
  network: DataNetwork | string;
  phoneNumber: string;
  plan_code: string;
}

export interface DataPurchaseResponse {
  id: string;
  reference: string;
  status: "SUCCESS" | "PENDING" | "FAILED";
  amount: number;
  phoneNumber: string;
  planName?: string;
}
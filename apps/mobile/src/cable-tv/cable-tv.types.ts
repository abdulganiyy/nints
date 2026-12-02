export type CableProvider =
  | "dstv"
  | "gotv"
  | "startimes";

export interface CablePackage {
  plan_code: string;
  display: string;
  amount: number;
  validity?: string;
  provider:string;
}

export interface ValidateSmartcardDto {
 identifier: CableProvider;
  iuc: string;
}

export interface ValidateSmartcardResponse {
  customerName: string;
  customerNumber: string;
  currentPackage?: string;
  dueDate?: string;
}

export interface CablePurchaseDto {
  identifier: CableProvider;
  iuc: string;
  plan: string;
}

export interface CablePurchaseResponse {
  id: string;
  reference: string;
  status: "SUCCESS" | "PENDING" | "FAILED";
  amount: number;
}
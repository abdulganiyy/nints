export type Disco =
  | "IKEDC"
  | "EKEDC"
  | "AEDC"
  | "KEDCO"
  | "EEDC"
  | "IBEDC"
  | "JED"
  | "KAEDCO"
  | "BEDC"
  | "YEDC"
  | "PHED";


  export type ElectricityPlan = {
  plan_code: string;
  plan_name: string;
  plan_id: string;
  min_amount: number;
  max_amount: number;
};


export type MeterType = "PREPAID" | "POSTPAID";

export interface ValidateMeterDto {
    identifier: string;
  plan:string;
  meter: string;
  type: string;
}

export interface ValidateMeterResponse {
  customerName: string;
  address?: string;
  meterNumber: string;
  disco: Disco;
}

export interface ElectricityPurchaseDto {
  identifier: string;
  plan:string;
  meter: string;
  type: string;
  amount: string;
}

export interface ElectricityPurchaseResponse {
  id: string;
  reference: string;
  status: "SUCCESS" | "PENDING" | "FAILED";
  amount: number;
  token?: string;
  units?: string;
}
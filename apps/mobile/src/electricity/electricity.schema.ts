import { z } from "zod";

export const electricitySchema = z.object({
  identifier: z.string().min(1, "Select a distribution company"),

  meterNumber: z
    .string()
    .min(6, "Enter a valid meter number")
    .max(30, "Meter number is too long"),

  meterType: z.enum(["PREPAID", "POSTPAID"]),

  amount: z
    .string()
    .refine(
      (value) => Number(value) >= 500,
      "Minimum electricity purchase is ₦500"
    ),
});

export type ElectricityFormValues = z.infer<
  typeof electricitySchema
>;
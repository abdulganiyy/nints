import { z } from "zod";

export const airtimeSchema = z.object({
  network: z.enum([
    "MTN",
    "AIRTEL",
    "GLO",
    "NINEMOBILE",
  ], {
    message: "Select a network",
  }),

  phoneNumber: z
    .string()
    .regex(/^(0|\+234)[0-9]{10,13}$/, "Enter a valid phone number"),

  amount: z
    .string()
    .refine(
      (value) => Number(value) >= 50,
      "Minimum airtime purchase is ₦50"
    ),
});

export type AirtimeFormValues = z.infer<
  typeof airtimeSchema
>;
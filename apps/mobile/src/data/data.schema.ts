import { z } from "zod";

export const dataSchema = z.object({
  network: z.enum([
    "MTN",
    "AIRTEL",
    "GLO",
    "9MOBILE",
  ]),
  phoneNumber: z
    .string()
    .regex(/^(?:0\d{10}|\+234\d{10})$/, "Invalid phone number"),
  plan_code: z.string().min(1, "Select a data plan"),
});

export type DataFormValues = z.infer<typeof dataSchema>;
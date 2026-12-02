import { z } from "zod";

export const cableTvSchema = z.object({
  provider: z.enum(["dstv", "gotv", "startimes"]),
  smartcardNumber: z
    .string()
    .min(6, "Enter a valid smartcard number")
    .max(30, "Smartcard number is too long"),
  planCode: z.string().min(1, "Select a subscription package"),
});

export type CableTvFormValues = z.infer<
  typeof cableTvSchema
>;
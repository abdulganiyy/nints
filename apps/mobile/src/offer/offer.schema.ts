import { z } from 'zod';

export const createOfferSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),

  description: z.string().optional(),

  financingType: z.enum([
    'MURABAHA',
    'QARD_HASAN',
    'OTHER',
  ]),

  amount: z.coerce.number().min(1000),

  minAmount: z.coerce.number().optional(),

  maxAmount: z.coerce.number().optional(),

  tenureDays: z.coerce.number().int().min(1),

  profitAmount: z.coerce.number().min(0),

  visibility: z.enum(['PUBLIC', 'PRIVATE']),
}).refine(
  (data) =>
    data.minAmount === undefined ||
    data.maxAmount === undefined ||
    data.minAmount <= data.maxAmount,
  {
    message: 'Minimum amount cannot exceed maximum amount',
    path: ['minAmount'],
  },
);


export const inviteBorrowerSchema = z.object({
  borrowerId: z.string().optional(),
  borrowerEmail: z.string().email().optional().or(z.literal('')),
  borrowerPhone: z.string().optional(),
}).refine(
  (data) =>
    Boolean(
      data.borrowerId ||
      data.borrowerEmail ||
      data.borrowerPhone
    ),
  {
    message: 'Enter a borrower ID, email or phone number',
  }
);

export type CreateOfferForm = z.infer<typeof createOfferSchema>;
export type InviteBorrowerForm = z.infer<typeof inviteBorrowerSchema>;
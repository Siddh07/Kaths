

import { z } from "zod";

export const productFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "Product name must be at least 2 characters.",
    })
    .max(100, {
      message: "Product name must be at most 100 characters.",
    }),
  thumbnail1: z.string().min(2, {
    message: "Please upload a product thumbnail.",
  }),
  thumbnail2: z.string().optional().nullable(),
  thumbnail3: z.string().optional().nullable(),
  top_description: z
    .string()
    .optional(),
  left_description: z
    .string()
    .optional(),
  bottom_description: z
    .string()
    .optional(),
  design_number: z.string().max(100, {
    message: "Design number must be at most 100 characters.",
  }),
  category_id: z.string().optional(),
  new_arrival: z.boolean().optional(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
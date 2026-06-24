import { z } from "zod";

export const productSampleFormSchema = z.object({
  sample: z.string().min(2, {
    message: "Please upload a product sample.",
  }),
});

export type ProductSampleFormValues = z.infer<typeof productSampleFormSchema>;
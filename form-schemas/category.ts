import { z } from "zod";

export const categoryFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "Category name must be at least 2 characters.",
    })
    .max(100, {
      message: "Category name must be at most 100 characters.",
    }),
  thumbnail: z.string().min(2, {
    message: "Please upload a category thumbnail.",
  }),
   hierarchy:  z.coerce.number().min(1),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
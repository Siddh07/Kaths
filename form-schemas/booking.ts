import { z } from "zod";

export const bookSchema = z.object({
  full_name: z.string().min(2, { message: "Name is required" }),
  email_address: z.string().email({ message: "Invalid email address" }),
  phone_number: z
    .string()
    .min(7, { message: "Phone number must be at least 7 digits" })
    .max(10, { message: "Phone number must not exceed 10 digits" }),
  quantity: z.string().optional(), 
  product_name: z.string(),
});

export type BookFormValues = z.infer<typeof bookSchema>;

import { z } from "zod";

export const dealerFormSchema = z.object({
  name: z
    .string()
    .min(2, {
      message: "Dealer name must be at least 2 characters.",
    })
    .max(100, {
      message: "Dealer name must be at most 100 characters.",
    }),
  address: z.string().min(2, {
    message: "Please upload a dealer address.",
  }),
  map_url: z.string().min(2, {
    message: "Please upload a dealer map url.",
  }),
});

export type DealerFormValues = z.infer<typeof dealerFormSchema>;

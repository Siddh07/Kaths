import { z } from "zod";

export const subscriberSchema = z.object({
  mail: z.string().min(1).max(200),

});

export type SubscriberFormValues = z.infer<typeof subscriberSchema>;

import { z } from "zod";

export const bannerFormSchema = z.object({
  thumbnail: z.string().min(1, { message: "Thumbnail is required." }),  
});

export type BannerFormValues = z.infer<typeof bannerFormSchema>;    
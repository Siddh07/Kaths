import { z } from "zod";

export const directorSchema = z.object({
  name: z.string().min(1).max(200),
  position: z.string().max(225).nullable().optional(),
  image: z.string().url().max(255),
    hierarchy:  z.coerce.number().min(1),

});

export type DirectorFormValues = z.infer<typeof directorSchema>;

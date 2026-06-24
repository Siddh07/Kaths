import { z } from "zod";

export const blogFormSchema = z.object({
  title: z
    .string()
    .min(2, {
      message: "Blog title must be at least 2 characters.",
    })
    .max(100, {
      message: "Blog title must be at most 100 characters.",
    }),

  description: z.string().optional(),

  short_description: z
    .string()
    .min(10, {
      message: "Short description must be at least 10 characters.",
    })
    .max(500, {
      message: "Short description must be at most 500 characters.",
    }),

  thumbnail: z.string().min(1, {
    message: "Thumbnail is required",
  }),

  author_name: z
    .string()
    .min(2, {
      message: "Author name must be at least 2 characters.",
    })
    .max(100, {
      message: "Author name must be at most 100 characters.",
    }),

  time_to_read: z.coerce.number().min(1, {
    message: "Time to read must be at least 1 minute.",
  }),
});

export type BlogFormValues = z.infer<typeof blogFormSchema>;
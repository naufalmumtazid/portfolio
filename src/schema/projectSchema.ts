import * as z from "zod";

export const projectSchema = z.object({
  title: z.string().min(1, "Project Title is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  techstack: z.string().min(1, "Tech stack is required"),
  start_month: z.number().min(1, "Minimum is 1").max(12, "Maximum is 12"),
  start_year: z.number().min(2000, "Minimum year is 2000"),
  end_month: z
    .number()
    .min(1, "Minimum is 1")
    .max(12, "Maximum is 12")
    .optional()
    .nullable(),
  end_year: z.number().min(2000, "Must be valid year").optional().nullable(),
  image: z.any().optional(),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

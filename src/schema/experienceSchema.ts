import * as z from "zod";

export const experienceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  companyName: z.string().min(1, "Company Name is required"),
  companyImage: z.any().optional(),
  description: z.string().min(5, "Description must be at least 5 characters"),
  start_month: z.number().min(1, "Minimum is 1").max(12, "Maximum is 12"),
  start_year: z.number().min(2000, "Minimum year is 2000"),
  end_month: z
    .number()
    .min(1, "Minimum is 1")
    .max(12, "Maximum is 12")
    .optional()
    .nullable(),
  end_year: z.number().min(2000, "Must be valid year").optional().nullable(),
  type: z.string().min(1, "Type is required"),
});

export type ExperienceFormValues = z.infer<typeof experienceSchema>;

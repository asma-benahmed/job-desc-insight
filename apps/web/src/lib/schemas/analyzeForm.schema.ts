import { z } from "zod";
import { MIN_CHARS } from "../constants/analyse-jd-form-Data";

export const analyzeFormSchema = z.object({
  jobDescription: z
    .string()
    .min(MIN_CHARS, `Job description must be at least ${MIN_CHARS} characters`),
  seniority: z.enum(["junior", "mid", "senior", ""]).optional(),
});

export type AnalyzeFormValues = z.infer<typeof analyzeFormSchema>;

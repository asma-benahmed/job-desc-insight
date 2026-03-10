
import { z } from "zod";

export const KeywordSchema = z.object({
  word: z.string(),
  count: z.number(),
});
export type Keyword = z.infer<typeof KeywordSchema>;

export const SeniorityLevel = z.enum(["junior", "mid", "senior"]);
export type SeniorityLevel = z.infer<typeof SeniorityLevel>;

export const AnalyzeRequestSchema = z.object({
  jobDescription: z
    .string()
    .min(20, "Job description must be at least 20 characters")
    .max(10000, "Job description must be under 10,000 characters"),
  seniority: SeniorityLevel.optional(),
});
export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;



import { z } from "zod";
import { KeywordSchema } from "./analyse-request-schema";

export const AnalyzeResponseSchema = z.object({
  wordCount: z.number(),
  readingTimeMinutes: z.number(),
  topKeywords: z.array(KeywordSchema),
  suggestedTitle: z.string(),
  linkedinIndustryCode: z
    .object({
      code: z.string(),
      name: z.string(),
      confidence: z.number().min(0).max(1),
    })
    .optional(),
});
export type AnalyzeResponse = z.infer<typeof AnalyzeResponseSchema>;

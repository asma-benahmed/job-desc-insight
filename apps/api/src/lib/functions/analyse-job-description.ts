import { AnalyzeRequest } from "../schemas/analyse-request-schema";
import { countWords } from "./count-words";
import { calcReadingTime } from "./calc-reading-time";
import { extractTopKeywords } from "./extract-top-keywords";
import { buildSuggestedTitle } from "./build-suggested-title";
import { inferLinkedInIndustry } from "./infer-linkedin-industry";
import { AnalyzeResponse } from "../schemas/analyse-response-schema";

/**
 * Main analyzer function
 * Combines all smaller helpers to produce a structured analysis.
 *
 * @param input - Job description and optional seniority
 * @returns Structured analysis with word count, reading time, top keywords, suggested title, and LinkedIn industry
 */
export async function analyzeJobDescription(
  input: AnalyzeRequest,
): Promise<AnalyzeResponse> {
  const { jobDescription, seniority } = input;

  const wordCount = countWords(jobDescription);
  const readingTimeMinutes = calcReadingTime(wordCount);
  const topKeywords = extractTopKeywords(jobDescription);
  const suggestedTitle = buildSuggestedTitle(topKeywords, seniority);
  const linkedinIndustryCode = inferLinkedInIndustry(jobDescription);

  return {
    wordCount,
    readingTimeMinutes,
    topKeywords,
    suggestedTitle,
    linkedinIndustryCode,
  };
}

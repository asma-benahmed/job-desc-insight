import { Keyword, SeniorityLevel } from "../schemas/analyse-request-schema";

/**
 * Build a suggested job title based on top keyword and optional seniority.
 * Defaults to "Professional Specialist" if no keyword found.
 *
 * @param keywords - Top keywords from job description
 * @param seniority - Optional seniority level
 */
export function buildSuggestedTitle(
  keywords: Keyword[],
  seniority?: SeniorityLevel
): string {
  const topWord = keywords[0]?.word ?? "Professional";
  const capitalised = topWord.charAt(0).toUpperCase() + topWord.slice(1);

  if (!seniority) return `${capitalised} Specialist`;

  const labelMap: Record<SeniorityLevel, string> = {
    junior: "Junior",
    mid: "Mid-Level",
    senior: "Senior",
  };

  return `${labelMap[seniority]} ${capitalised} Specialist`;
}
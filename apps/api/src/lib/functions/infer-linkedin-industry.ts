import { AnalyzeResponse } from "../schemas/analyse-response-schema";

/**
 * Simple keyword-based LinkedIn industry inference.
 * Returns a code, name, and confidence score (0-0.95).
 *
 * @param text - Job description
 */
const INDUSTRY_HINTS = [
  { keywords: ["software", "developer", "frontend", "backend"], code: "4", name: "Software Development" },
  { keywords: ["data", "analytics", "machine learning"], code: "3", name: "Technology, Information and Internet" },
  { keywords: ["finance", "banking", "investment"], code: "43", name: "Financial Services" },
  { keywords: ["marketing", "seo", "brand"], code: "80", name: "Advertising Services" },
  { keywords: ["healthcare", "medical", "hospital"], code: "14", name: "Hospitals and Health Care" },
  { keywords: ["design", "ux", "ui"], code: "47", name: "Design Services" },
  { keywords: ["sales", "crm", "quota"], code: "109", name: "Business Consulting and Services" },
  { keywords: ["education", "teaching", "curriculum"], code: "69", name: "Education" },
  { keywords: ["logistics", "supply chain", "warehouse"], code: "116", name: "Transportation, Logistics, Supply Chain and Storage" },
  { keywords: ["legal", "compliance", "lawyer"], code: "9", name: "Law Practice" },
  { keywords: ["cybersecurity", "infosec", "soc"], code: "244", name: "Computer and Network Security" },
];

export function inferLinkedInIndustry(
  text: string
): AnalyzeResponse["linkedinIndustryCode"] {
  const lower = text.toLowerCase();
  let bestMatch = { code: "4", name: "Software Development", score: 0 };

  for (const hint of INDUSTRY_HINTS) {
    const score = hint.keywords.reduce((acc, kw) => acc + (lower.includes(kw) ? 1 : 0), 0);
    if (score > bestMatch.score) bestMatch = { ...hint, score };
  }

  const confidence = Math.min(0.95, bestMatch.score * 0.15 + 0.4);
  return { code: bestMatch.code, name: bestMatch.name, confidence };
}
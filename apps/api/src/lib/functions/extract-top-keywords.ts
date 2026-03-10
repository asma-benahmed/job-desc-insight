import { STOP_WORDS } from "../constants/stop-words";
import { Keyword } from "../schemas/analyse-request-schema";

/**
 * Extract the top N keywords from a text.
 * - Converts text to lowercase
 * - Removes non-alphanumeric characters
 * - Excludes stop words and words shorter than 3 letters
 * - Returns an array of { word, count } sorted by frequency
 *
 * @param text - Input job description
 * @param topN - Number of keywords to return (default: 5)
 */
export function extractTopKeywords(text: string, topN = 5): Keyword[] {
  const cleanedText = text.toLowerCase().replaceAll(/[^a-z0-9\s]/g, " ");

  const words = cleanedText
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));

  const freq = new Map<string, number>();
  for (const word of words) {
    freq.set(word, (freq.get(word) ?? 0) + 1);
  }

  return Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word, count]) => ({ word, count }));
}
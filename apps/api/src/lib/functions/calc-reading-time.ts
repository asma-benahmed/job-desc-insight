/**
 * Estimate reading time based on word count.
 * Assumes an average reading speed of 200 words per minute.
 * Ensures a minimum of 1 minute for very short texts.
 *
 * @param wordCount - Total words
 * @returns Estimated reading time in minutes
 */
export function calcReadingTime(wordCount: number): number {
  const WPM = 200;
  return Math.max(1, Math.round(wordCount / WPM));
}
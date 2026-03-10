/**
 * Count the number of words in a given text.
 * Trims the text and splits by whitespace.
 *
 * @param text - The input string
 * @returns Number of words
 */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
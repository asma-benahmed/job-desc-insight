export type AnalysisResult = {
  wordCount: number;
  readingTimeMinutes: number;
  topKeywords: {
    word: string;
    count: number;
  }[];
  suggestedTitle: string;
  linkedinIndustryCode: {
    code: string;
    name: string;
    confidence: number;
  };
};

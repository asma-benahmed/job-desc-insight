"use client";

import { AnalysisResult } from "@/lib/types/analyse";
import { StatCard } from "./stat-card";

interface Props {
  result: AnalysisResult;
}

export function ResultsPanel({ result }: Readonly<Props>) {
  const {
    wordCount,
    readingTimeMinutes,
    topKeywords,
    suggestedTitle,
    linkedinIndustryCode,
  } = result;

  return (
    <section aria-label="Analysis results" className="space-y-2">
      <h2
        className="text-xl font-black tracking-tight"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Analysis Results
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        <StatCard
          label="Word Count"
          value={wordCount?.toLocaleString()}
          delay="delay-100"
        />
        <StatCard
          label="Reading Time"
          value={`${readingTimeMinutes} min`}
          delay="delay-200"
        />
        <StatCard
          label="Suggested Title"
          value={suggestedTitle}
          highlight
          delay="delay-300"
          className="col-span-2 sm:col-span-1"
        />
      </div>

      {/* ── Keywords ── */}
      <div className="rounded-2xl border border-gray-100 p-5 animate-slide-in delay-500 bg-white">
        <h3
          className="text-sm font-semibold mb-3"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-muted)",
          }}
        >
          TOP KEYWORDS
        </h3>
        <ol className="space-y-3" aria-label="Top 5 keywords">
          {topKeywords.map((kw, idx) => {
            const maxCount = topKeywords[0]?.count ?? 1;
            const pct = Math.round((kw.count / maxCount) * 100);

            return (
              <li key={kw.word} className="flex flex-col gap-2">
                {/* Row 1: number + keyword */}
                <div className="flex items-start gap-3 flex-wrap">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 text-white"
                    style={{
                      backgroundColor: "var(--color-accent)",
                      fontFamily: "var(--font-mono)",
                    }}
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <span className="flex-1 min-w-0 text-sm font-medium capitalize break-words">
                    {kw.word}
                  </span>
                </div>

                {/* Row 2: meter + count */}
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex-1 min-w-0 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 bg-black"
                      style={{
                        width: `${pct}%`,
                      }}
                      aria-valuenow={kw.count}
                      aria-label={`${kw.word}: ${kw.count} occurrences`}
                    />
                  </div>
                  <span
                    className="text-xs tabular-nums text-right flex-shrink-0"
                    style={{
                      color: "var(--color-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    ×{kw.count}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ── LinkedIn Industry ── */}
      {linkedinIndustryCode && (
        <div className="rounded-2xl border-1 border-gray-100 p-5 animate-slide-in delay-500 bg-white">
          <h3
            className="text-sm font-semibold mb-3"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-muted)",
            }}
          >
            LINKEDIN INDUSTRY
          </h3>
          <div className="flex items-center gap-3 flex-wrap">
            <span
              className="px-3 py-1 rounded-full text-sm font-bold text-white"
              style={{
                backgroundColor: "var(--color-accent)",
                fontFamily: "var(--font-mono)",
              }}
            >
              #{linkedinIndustryCode.code}
            </span>
            <span className="font-semibold">{linkedinIndustryCode.name}</span>
            <span
              className="ml-auto text-xs"
              style={{
                color: "var(--color-muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              {Math.round(linkedinIndustryCode.confidence * 100)}% confidence
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

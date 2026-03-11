import { AnalyzerForm } from "@/components/app/job-desc-analyser-form";
import Link from "next/link";

export default function AppPage() {
  return (
    <div className="bg-gray-100">
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          borderColor: "var(--color-border)",
          backgroundColor: "white",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-semibold flex items-center gap-2 transition-opacity hover:opacity-70"
            style={{ color: "var(--color-muted)" }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M13 8H3M7 4L3 8l4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back
          </Link>
          <span className="text-xl font-black tracking-tight">
            Job{" "}
            <span className="bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Insight
            </span>
          </span>
          <div className="w-16" aria-hidden="true" />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-6">
        <div className="mb-6 animate-fade-up">
          <h1 className="text-2xl font-black mb-2 tracking-tight">
            Analyze a Job Description
          </h1>
        </div>

        <div className="animate-fade-up delay-100">
          <AnalyzerForm />
        </div>
      </main>
    </div>
  );
}

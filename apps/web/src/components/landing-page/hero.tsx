import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-24 px-6">
      <div className="relative max-w-4xl mx-auto text-center">
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tighter mb-6 animate-fade-up delay-100 text-balance"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Decode any
          <br />
          <span
            className="bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent animate-gradient"
            style={{ fontFamily: "var(--font-display)" }}
          >
            job description
          </span>
          <br />
          in seconds.
        </h1>

        <p
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-12 animate-fade-up delay-200 text-balance"
          style={{ color: "var(--color-muted)", lineHeight: "1.8" }}
        >
          Paste a job description and instantly surface keywords, reading time,
          a suggested title and the right LinkedIn industry code.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold border-2 transition-all duration-300 hover:bg-gray-100"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)",
              color: "black",
              fontFamily: "var(--font-display)",
              boxShadow: "0 3px 8px rgba(139, 92, 246, 0.3)",
              border: "none",
            }}
          >
            See how it works
          </a>
          <Link
            href="/app"
            data-testid="hero-cta"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%)",
              color: "black",
              fontFamily: "var(--font-display)",
              boxShadow: "0 3px 8px rgba(139, 92, 246, 0.3)",
            }}
          >
            Try the app
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

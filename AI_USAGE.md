# AI-Assisted Workflow — Job Description Insight

## IDE & LLM Used

- **IDE**: VS CODE
- **AI Extension**: Official Codex extension
- **Chat model**: Claude Sonnet 4.6 (via claude.ai)

---

## Key Prompts Used

### 1 — Project scaffolding & monorepo layout

> "Set up a TypeScript monorepo with two packages: `apps/web` (Next.js 14 App Router + Tailwind 4) and `apps/api` (Express.js).

**Kept**: Overall folder structure (`apps/web`, `apps/api`, `packages/shared`).  
**Changed**: Removed the proposed `concurrently` wrapper and replaced it with a leaner `npm-run-all2` setup.
**Rejected**: AI proposed a full Turborepo pipeline overkill for this scope and would have added ~3 min of config noise.

---

### 2 — LinkedIn industry inference

> "Write a TypeScript function `inferLinkedInIndustry(text: string)` that maps a job description to the most relevant LinkedIn industry code using a keyword hint table covering software, data, finance, marketing, healthcare, design, sales, education, logistics, legal and cybersecurity. Score each industry by counting keyword matches, pick the highest, and return `{ code, name, confidence }` capped at 0.95."

**Kept**: The `reduce` scoring logic, the confidence formula (`score * 0.15 + 0.4`), the `Math.min(0.95, ...)` cap, and the `INDUSTRY_HINTS` table structure.  
**Changed**: Added a default fallback of `"Software Development"` with `score: 0` so the function always returns a value even with zero matches. Typed the return value against `AnalyzeResponse["linkedinIndustryCode"]` instead of an inline type to stay consistent with the shared schema.  
**Rejected**: AI initially suggested fetching the LinkedIn industry list live from the Microsoft docs URL at inference time, replaced with a static curated table since it adds latency and a network failure point with no real benefit.
---

### 3 — Landing page SEO + JSON-LD

> "Generate a Next.js App Router `page.tsx` for a SaaS landing page called 'Job Description Insight'. Include: `<title>`, meta description, Open Graph tags via Next.js `generateMetadata`, and a JSON-LD `SoftwareApplication` schema. Hero section with headline, subheadline, a 'Try the app' CTA button, and a short feature grid. Tailwind 4 utility classes only, no external UI lib."

**Kept**: everything.  
**Changed**: Decomposed the generated code into focused sub-components and refined the visual design for better hierarchy and spacing
**Rejected**: AI proposed a full-bleed gradient hero with a stock SVG blob, replaced with a cleaner typographic hero for faster paint and better accessibility contrast ratios.

---

### 4 — App page form + results panel

> "Build a Next.js client component `AnalyzeForm`. It has a controlled textarea (min-length 20 for submit to enable), a seniority select, a submit button disabled while invalid or loading, inline error for textarea < 20 chars, and a loading spinner. On success render a results card grid: wordCount, readingTime, topKeywords as a small bar chart, suggestedTitle. Use Tailwind 4, no external component lib."

**Kept**: Controlled form pattern.  
**Changed**: Replaced the raw fetch call with React Query's useMutation and extracted the logic into a custom useAnalyze hook for cleaner separation of concerns and built-in loading/error state management. 

---

### 5 — Playwright E2E tests

> "Write a Playwright test suite in TypeScript covering the full user flow: landing page renders with correct `<title>`, meta description, OG tags, JSON-LD schema, and a visible 'Try the app' CTA. Clicking the CTA navigates to `/app`. The app page has a `noindex` robots meta. The form accepts a job description textarea and a seniority select, submits to the API, and renders a results panel with Word Count, Reading Time, and Suggested Title. A short input (under 20 chars) shows an inline validation error. Use `getByTestId` for the CTA, `getByRole` and `getByLabel` for form fields, and `getByLabel('Analysis results')` for the results panel."

**Kept**: The `getByRole` and `getByLabel` locator strategy, `expect(page).toHaveURL(/\/app/)` assertion, `dotenv` config pointing to `.env.local` so `NEXT_PUBLIC_BASE_URL` is resolved at test time, and the five-test structure (SEO, navigation, noindex, full submit flow, validation error).  
**Changed**: Split into focused single-responsibility tests instead of one long flow — easier to diagnose failures. Validation error test uses `blur()` before clicking submit to trigger the inline error message reliably.  
**Rejected**: AI generated a single monolithic test covering everything in sequence — fragile because one failing step breaks all subsequent assertions; split into 5 independent tests instead.

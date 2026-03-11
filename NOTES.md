# PR Notes — Job Description Insight

## Actual Time Spent

| Phase | Minutes |
|---|---|
| Project scaffolding (monorepo, TS configs, scripts) | 10 |
| Express API (`/api/analyze`, Zod, analyzer lib) | 15 |
| Landing page (Design, SEO, layout, CTA) | 5 |
| App page (form, results panel, loading/error states, api integration) | 30 |
| Playwright E2E test | 10 |
| Documentation (this file + AI_USAGE.md) | 10 |
| **Total** | **~80 min** |

---

## Tradeoffs & Assumptions

### Monorepo without Turborepo
Chose a plain npm workspaces setup (`apps/web`, `apps/api`, `packages/shared`) over Turborepo to avoid a heavy config layer for a two-app project. `npm-run-all2` orchestrates the `dev` script in parallel. If caching becomes a bottleneck, Turbo is a one-command upgrade.

### No database / persistence
The `POST /api/analyze` endpoint is stateless and deterministic — no DB, no auth. Assumption: the brief asks for an *analysis* tool, not a history/saved-results feature. Persistence would be the natural next layer.

### Tailwind 4 (CSS-first config)
Tailwind 4 ships with a CSS `@import "tailwindcss"` model instead of a `tailwind.config.js`. Design tokens (`--color-brand`, etc.) are declared in `app/globals.css`. No `tailwind.config.ts` at the root — this is the correct Tailwind 4 pattern and intentional.

### Keyword algorithm
`topKeywords` uses a simple frequency count after lowercasing and stripping punctuation, excluding ~80 English stopwords. For a production tool this would be replaced by TF-IDF or an NLP library (`natural`, `compromise`), but the simple approach is fast, testable, and correct for the scope.

### `noindex` on `/app`
Implemented via Next.js `generateMetadata` returning `{ robots: { index: false } }` — renders as `<meta name="robots" content="noindex">` and is confirmed by the E2E test.

### CORS
Express API allows `http://localhost:3000` in dev. In production this should be an env-var allowlist (`ALLOWED_ORIGINS`). The env var is already wired; the default is set safely.

---

## What I'd Do Next With 1 Extra Hour

1. **Unit tests** 

2. **Stream the AI LinkedIn enrichment**

3. **Rate limiting & error monitoring** — add `express-rate-limit` on the API (5 req/min per IP) and Sentry DSN env vars wired to both Next.js and Express error handlers.

4. Design enhancements

5. Move the common schema to root shared folder

5. **CI pipeline** — add a GitHub Actions workflow: `npm install → typecheck → test:e2e` on every PR, with Playwright HTML report uploaded as an artifact.

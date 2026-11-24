# Architecture

## Milestones

1. **Foundation and Next.js setup** (this milestone)
2. Existing pages rebuilt with visual parity, including the hero robot video
3. Supabase schema, seed-data structure and source-verification workflow
4. Shared provider-independent AI service and SkillLens
5. Industry Insights and charts (Highcharts, pending a licence check)
6. Entrance Roadmap
7. Shared features (bookmarks, saved reports, progress, PDF export), responsiveness and testing
8. Deployment preparation (Vercel)

## Routes

| Route                               | What it does                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------------ |
| `/`, `/about`                       | Landing and about pages                                                        |
| `/skilllens`                        | Details form, skill self-rating, scenario questions and the readiness report   |
| `/industry-insights`                | Industry explorer, six source-cited charts, role explorer, written insights    |
| `/entrance-roadmap`                 | Exam search, filters, save and compare; college explorer                       |
| `/entrance-roadmap/exams/[slug]`    | Eligibility, pattern, syllabus, dates, fees, selection, participating colleges |
| `/entrance-roadmap/colleges/[slug]` | Courses, accepted exams and admission criteria                                 |
| `POST /api/skilllens/analyze`       | Validates answers, scores them, adds an optional AI explanation                |
| `GET /api/health/supabase`          | Supabase connectivity check                                                    |

## Data layer

- `src/data/*.ts` holds typed, source-cited records (`sources.ts`, `exams.ts`, `colleges.ts`, `careers.ts`). Fields that could not be verified are left out and named in `unavailable`, and the UI shows an explicit unavailable state.
- `src/data/generated/*.json` is produced by `scripts/data/` from public datasets (see [DATA_SOURCES.md](DATA_SOURCES.md)).
- `supabase/migrations/` mirrors this shape in Postgres with RLS. The app works fully from the bundled files; Supabase is used only to store anonymous SkillLens results when `SUPABASE_SERVICE_ROLE_KEY` is set.

## SkillLens and AI

Scores are computed by fixed rules in `src/lib/skilllens/score.ts` (self-rating sets each skill's level; a scenario answer moves it 40% towards right or wrong; readiness is the weight-averaged level). When an AI key is configured, `src/lib/ai/provider.ts` asks the provider in `AI_PROVIDER` (Gemini, Groq, OpenRouter or OpenAI) to explain the result in plain language. The AI never changes the scores and is given only the computed facts. Any AI failure or invalid output falls back to the rules-based summary.

## Principles

- **Verified data first.** Every factual record (dates, eligibility, salaries, statistics, courses) carries a source URL and a verification date. AI only interprets and personalises records it is given, and never invents facts.
- **Server-only secrets.** AI and Supabase service keys are read through `src/lib/env.ts` on the server only. The browser gets only the Supabase anon key under read-only RLS.
- **No accounts in v1.** Bookmarks, reports and preparation progress live in `localStorage`.
- **Out of scope:** authentication, Resume Builder, Interview Coach, Dashboard, notifications, mock-test engine, payments, automatic applications, admission guarantees and score predictions.

## Rendering

`cacheComponents` and `partialPrefetching` are enabled (the Next.js 16 defaults from `create-next-app`). Pages are static by default. The navbar reads `usePathname()` and is wrapped in `<Suspense>` in the root layout, so future dynamic routes do not block prerendering.

## Industry Insights market layer

`src/data/market/` sits beside `src/data/industry.ts`: taxonomy roles (SkillLens `careerTaxonomy`, 30 industries / 96 specializations / 10 sub-specializations / 423 roles) map through `ROLE_MAPPINGS` to ISCO-08/ESCO classifications and to normalized `MetricRecord`s. `resolveCareerMarket(roleId)` is the only path from role to statistics and returns explicit `role | industry | proxy | none` states per metric. The UI (`CareerExplorer` via `RolePicker`, `CareerIntelligence`, `CompareCareers`, `MarketTrends`) renders those states verbatim — no client-side statistic computation. Selection state lives in `InsightsExperience` and mirrors to `?role=<roleId>`.

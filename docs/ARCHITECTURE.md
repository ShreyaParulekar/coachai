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

| Route                | Status                                     |
| -------------------- | ------------------------------------------ |
| `/`                  | Foundation hero; full rebuild in M2        |
| `/about`             | Placeholder; rebuild in M2                 |
| `/skilllens`         | Placeholder; landing in M2, analysis in M4 |
| `/industry-insights` | Placeholder; M5                            |
| `/entrance-roadmap`  | Placeholder; M6                            |

## Principles

- **Verified data first.** Every factual record (dates, eligibility, salaries, statistics, courses) carries a source URL and a verification date. AI only interprets and personalises records it is given, and never invents facts.
- **Server-only secrets.** AI and Supabase service keys are read through `src/lib/env.ts` on the server only. The browser gets only the Supabase anon key under read-only RLS.
- **No accounts in v1.** Bookmarks, reports and preparation progress live in `localStorage`.
- **Out of scope:** authentication, Resume Builder, Interview Coach, Dashboard, notifications, mock-test engine, payments, automatic applications, admission guarantees and score predictions.

## Rendering

`cacheComponents` and `partialPrefetching` are enabled (the Next.js 16 defaults from `create-next-app`). Pages are static by default. The navbar reads `usePathname()` and is wrapped in `<Suspense>` in the root layout, so future dynamic routes do not block prerendering.

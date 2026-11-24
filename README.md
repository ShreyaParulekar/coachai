# Coach AI

AI-assisted career guidance for students. Coach AI has three modules:

- **SkillLens**: skill assessment, priority skill gaps, a learning roadmap, and course and project recommendations.
- **Industry Insights**: industries and roles, India/global comparisons, verified market data and charts.
- **Entrance Roadmap**: Indian entrance exams, official eligibility and dates, and personalised preparation plans.

The visual design comes from the original Framer site (https://funky-tone-933560.framer.app/), rebuilt in Next.js.

## Tech stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Zod · Highcharts · Supabase · Vitest + Testing Library. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md).

## Getting started

Requires Node.js 22+.

```bash
npm ci
cp .env.example .env.local   # optional: every variable has a working fallback
npm run dev                  # http://localhost:3000
```

## Environment variables

All optional; see [.env.example](.env.example).

| Variable                                                                 | Where       | Purpose                                                    |
| ------------------------------------------------------------------------ | ----------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                                   | public      | Canonical URL for metadata and sitemap                     |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`              | public      | Supabase project (read-only under RLS)                     |
| `SUPABASE_SERVICE_ROLE_KEY`                                              | server only | Stores anonymous SkillLens results                         |
| `AI_PROVIDER`, `AI_MODEL`                                                | server only | `gemini`, `groq`, `openrouter` or `openai`; model override |
| `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `OPENAI_API_KEY` | server only | Key for the selected provider                              |

Without an AI key, SkillLens still produces the full report; only the plain-language explanation comes from rules instead of AI.

## Database (Supabase)

Migrations live in `supabase/migrations/`. With the [Supabase CLI](https://supabase.com/docs/guides/cli):

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

Or paste the SQL file into the Supabase SQL editor. The migration creates reference tables (`sources`, `exams`, `colleges`, `college_programmes`, `programme_exams`, `record_sources`) with public read-only RLS, and `skilllens_reports`, which only the server can write.

## Scripts

| Script                                    | Purpose                                       |
| ----------------------------------------- | --------------------------------------------- |
| `npm run dev`                             | Start the dev server                          |
| `npm run build` / `npm start`             | Production build and serve                    |
| `npm run lint`                            | ESLint (Next.js core-web-vitals + TypeScript) |
| `npm run typecheck`                       | Generate route types and run `tsc`            |
| `npm test`                                | Unit tests (Vitest, jsdom)                    |
| `npm run format` / `npm run format:check` | Prettier (with Tailwind class sorting)        |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, format check, tests and build on every pull request.

## Project structure

```
src/
  app/                 routes (App Router), metadata, icons, robots, sitemap
  components/
    layout/            Navbar, Footer, Logo
    ui/                Button, Badge, Card, Container, SectionHeader, GlowOrbs, Starfield
    skilllens/         form, assessment and report
    industry/          charts, chart grid, industry and role explorers
    entrance/          exam and college explorers, key dates, save buttons
    data/              source list
  data/                typed, source-cited records and generated datasets
  lib/                 env schema, AI provider, SkillLens scoring, entrance helpers, Supabase clients
supabase/migrations/   database schema and RLS
scripts/data/          dataset processing scripts
docs/                  architecture, design system and data sources
tests/                 cross-cutting tests
```

## Workflow

Work happens on feature branches. Changes reach `main` only through reviewed pull requests. Never commit `.env*` files or secrets.

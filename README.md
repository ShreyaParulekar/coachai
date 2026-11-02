# Coach AI

AI-assisted career guidance for students. Coach AI has three modules:

- **SkillLens**: skill assessment, priority skill gaps, a learning roadmap, and course and project recommendations.
- **Industry Insights**: industries and roles, India/global comparisons, verified market data and charts.
- **Entrance Roadmap**: Indian entrance exams, official eligibility and dates, and personalised preparation plans.

The visual design comes from the original Framer site (https://funky-tone-933560.framer.app/), rebuilt in Next.js.

## Tech stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · Zod · Vitest + Testing Library. Supabase, the AI service and charts are added in later milestones (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)).

## Getting started

Requires Node.js 22+.

```bash
npm ci
cp .env.example .env.local   # optional for now, since no secrets are needed yet
npm run dev                  # http://localhost:3000
```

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
    layout/            Navbar, Footer, Logo, ModulePlaceholder
    ui/                Button, Badge, Card, Container, SectionHeader, GlowOrbs, Starfield
  lib/                 site config, env schema, helpers
docs/                  architecture and design-system notes
tests/                 cross-cutting tests
```

## Workflow

Work happens on feature branches. Changes reach `main` only through reviewed pull requests. Never commit `.env*` files or secrets.

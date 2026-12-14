# Coach AI

**An AI-assisted career guidance platform that helps students explore their skills, understand career opportunities, and plan their higher-education journey.**

Coach AI brings three student-focused tools together in one place: skill assessment, industry exploration, and entrance-exam planning.

## About the Project

Students often need to consult multiple sources to understand which skills to develop, what different industries expect, and which entrance exams may align with their goals. Coach AI is designed to make this exploration more structured by combining these resources in one platform.

## Design & Development Process

The initial visual design and interface were created in **Framer**. After establishing the visual direction and page layouts, the project was brought into the local development environment, where the implementation was edited, refined, and extended directly in code. The current application uses Next.js, React, and the rest of the stack listed below. This workflow allowed the project to move from a visual prototype into a locally developed application while keeping the original design direction as its starting point.

## Features

### SkillLens
Helps students assess their skills and identify areas to improve.

- Skill assessment and prioritised skill gaps
- Personalised learning roadmap
- Course and project recommendations
- Plain-language assessment report

### Industry Insights
Helps students explore industries and career roles using structured information and visualisations.

- Industry and role exploration
- India and global market comparisons
- Market data visualisations and charts
- Referenced data sources

### Entrance Roadmap
Helps students explore Indian entrance examinations and plan their preparation.

- Entrance exam and college exploration
- Eligibility criteria and important dates
- Personalised preparation plans
- Information linked to official sources

## Data Coverage & Limitations

Coach AI includes structured, source-referenced data for its industry and entrance-exam experiences, but the dataset is currently **limited in breadth**. A large, comprehensive dataset covering every industry, role, institution, and entrance examination has not yet been added. As a result, the available options and comparisons represent the data currently included in the project, not an exhaustive catalogue. Expanding and regularly validating this dataset is an important area for future development.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion |
| Validation | Zod |
| Data visualisation | Highcharts |
| Backend and database | Supabase |
| Testing | Vitest, Testing Library |

For architecture and data implementation details, see [Architecture](docs/ARCHITECTURE.md) and [Data Sources](docs/DATA_SOURCES.md).

## Getting Started

### Prerequisites

- Node.js 22+
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/ShreyaParulekar/coachai.git
cd coachai
npm ci
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Environment variables are optional for the documented fallback experience. See [.env.example](.env.example) for the available configuration.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata and sitemap |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project connection |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side storage for anonymous SkillLens reports |
| `AI_PROVIDER`, `AI_MODEL` | Selects the AI provider and optional model override |
| `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `OPENAI_API_KEY` | API key for the selected AI provider |

Without an AI API key, SkillLens still generates a report; its plain-language explanation uses the rules-based fallback.

Keep secrets in your local environment file. **Never commit API keys or `.env` files.**

## Database Setup

Supabase migrations are stored in `supabase/migrations/`.

Using the [Supabase CLI](https://supabase.com/docs/guides/cli):

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

You can also run the migration SQL through the Supabase SQL Editor. The migrations create reference tables with public read-only access policies and a `skilllens_reports` table that is writable only by the server.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate route types and run TypeScript checks |
| `npm test` | Run unit tests |
| `npm run format` | Format files with Prettier |
| `npm run format:check` | Check formatting |

The GitHub Actions workflow runs linting, type checking, formatting checks, tests, and a production build on pull requests.

## Project Structure

```text
src/
  app/                 Routes, metadata, icons, robots, sitemap
  components/
    layout/            Navbar, Footer, Logo
    ui/                Reusable interface components
    skilllens/         Skill assessment and reports
    industry/          Industry and role exploration
    entrance/          Exam and college exploration
    data/              Data-related components
  data/                Typed, source-cited records and datasets
  lib/                 Environment, AI, scoring, and Supabase logic
supabase/migrations/   Database schema and row-level security
scripts/data/          Dataset processing scripts
docs/                  Architecture, design system, and data sources
tests/                 Automated tests
```

## Development Workflow

Development follows a feature-branch workflow. Changes are merged into `main` through reviewed pull requests. Do not commit environment files or secrets.

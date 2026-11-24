-- Coach AI core schema.
-- Reference data (sources, exams, colleges) mirrors the typed, source-cited files in src/data so the
-- app can move to Supabase without changing data shape. SkillLens reports are anonymous aggregates.

create table if not exists public.sources (
  id text primary key,
  title text not null,
  publisher text not null,
  url text not null check (url like 'https://%'),
  kind text not null check (kind in ('official', 'dataset', 'statistics')),
  retrieved date not null,
  published text,
  geography text,
  methodology text,
  license text
);

create table if not exists public.exams (
  slug text primary key,
  name text not null,
  full_name text not null,
  conducting_body text not null,
  level text not null check (level in ('UG', 'PG')),
  streams text[] not null default '{}',
  cycle text not null,
  cycle_status text not null check (cycle_status in ('current', 'previous')),
  summary text not null,
  official_url text not null check (official_url like 'https://%'),
  -- eligibility, pattern, syllabus, dates, fees, selection and unavailable fields as published.
  details jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.colleges (
  slug text primary key,
  name text not null,
  short_name text not null,
  city text not null,
  state text not null,
  type text not null,
  streams text[] not null default '{}',
  admission text[] not null default '{}',
  official_url text not null check (official_url like 'https://%'),
  updated_at timestamptz not null default now()
);

create table if not exists public.college_programmes (
  id bigint generated always as identity primary key,
  college_slug text not null references public.colleges (slug) on delete cascade,
  name text not null,
  level text not null check (level in ('UG', 'PG', 'Doctoral')),
  unique (college_slug, name)
);

create table if not exists public.programme_exams (
  programme_id bigint not null references public.college_programmes (id) on delete cascade,
  exam_slug text not null references public.exams (slug) on delete cascade,
  primary key (programme_id, exam_slug)
);

create table if not exists public.record_sources (
  record_type text not null check (record_type in ('exam', 'college')),
  record_slug text not null,
  source_id text not null references public.sources (id) on delete restrict,
  primary key (record_type, record_slug, source_id)
);

create index if not exists programme_exams_exam_idx on public.programme_exams (exam_slug);

-- Anonymous SkillLens results: no names, free-text roles or IP addresses are stored.
create table if not exists public.skilllens_reports (
  id uuid primary key default gen_random_uuid(),
  track_id text not null,
  readiness smallint not null check (readiness between 0 and 100),
  band text not null check (band in ('foundation', 'developing', 'ready')),
  skill_levels jsonb not null,
  narrative_source text not null check (narrative_source in ('ai', 'rules')),
  created_at timestamptz not null default now()
);

create index if not exists skilllens_reports_track_idx on public.skilllens_reports (track_id, created_at desc);

-- Row Level Security: reference data is public read-only; reports are written only by the server
-- (service role bypasses RLS) and are not readable with the anon key.
alter table public.sources enable row level security;
alter table public.exams enable row level security;
alter table public.colleges enable row level security;
alter table public.college_programmes enable row level security;
alter table public.programme_exams enable row level security;
alter table public.record_sources enable row level security;
alter table public.skilllens_reports enable row level security;

create policy "Public read sources" on public.sources for select to anon, authenticated using (true);
create policy "Public read exams" on public.exams for select to anon, authenticated using (true);
create policy "Public read colleges" on public.colleges for select to anon, authenticated using (true);
create policy "Public read programmes" on public.college_programmes for select to anon, authenticated using (true);
create policy "Public read programme exams" on public.programme_exams for select to anon, authenticated using (true);
create policy "Public read record sources" on public.record_sources for select to anon, authenticated using (true);

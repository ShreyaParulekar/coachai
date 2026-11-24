-- SkillLens anonymous aggregate reports.
-- Standalone forward migration: the live database never received
-- 20261105000000_coachai_core.sql, so only this table is created here.
-- The core file uses `create table if not exists`, so applying it later is
-- still safe. No personal identifiers are stored by design.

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

-- RLS enabled with intentionally NO policies: anon/authenticated get nothing.
-- Inserts happen only via the server-side service-role client, which bypasses RLS.
alter table public.skilllens_reports enable row level security;

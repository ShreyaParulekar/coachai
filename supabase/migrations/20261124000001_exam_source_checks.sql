-- Entrance Roadmap source-monitoring history.
-- One row per official source per check run. Written only by
-- scripts/exams/check_sources.ts via the service-role client; RLS enabled
-- with no policies so anon/authenticated roles get nothing.

create table if not exists public.exam_source_checks (
  id bigint generated always as identity primary key,
  source_id text not null,
  url text not null,
  checked_at timestamptz not null default now(),
  http_status integer,
  final_url text,
  etag text,
  last_modified text,
  content_hash text,
  bytes integer,
  result text not null check (result in ('ok', 'changed', 'broken', 'redirect', 'new')),
  note text
);

create index if not exists exam_source_checks_source_idx
  on public.exam_source_checks (source_id, checked_at desc);

alter table public.exam_source_checks enable row level security;

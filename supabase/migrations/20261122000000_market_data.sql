-- Industry Insights market-data layer.
-- Isolated, prefixed tables in public schema. No public read/write policies:
-- access is service-role only via server routes. Existing app tables untouched.

create table if not exists public.market_sources (
  id text primary key,
  title text not null,
  publisher text not null,
  url text not null,
  kind text not null,
  retrieved date,
  published text,
  geography text,
  methodology text,
  license text,
  imported_at timestamptz not null default now()
);

create table if not exists public.market_metrics (
  id text primary key,               -- deterministic: source:kind:geo:segment:period
  role_id text,                      -- set only for role-specific records
  isco08 text,
  esco text,
  isic4 text,
  geo text not null check (geo in ('IN', 'ROW')),
  period text not null,
  kind text not null,
  segment text,
  value double precision,            -- null = measured but below threshold; never zero-filled
  unit text not null,
  currency text check (currency in ('USD', 'INR')),
  n integer,
  availability text not null check (availability in ('role', 'industry', 'proxy', 'occupation', 'national')),
  source_id text not null references public.market_sources(id),
  method text not null,
  published text,
  retrieved date,
  imported_at timestamptz not null default now()
);

create index if not exists market_metrics_role_idx on public.market_metrics (role_id);
create index if not exists market_metrics_kind_geo_idx on public.market_metrics (kind, geo);
create index if not exists market_metrics_source_idx on public.market_metrics (source_id);
create index if not exists market_metrics_period_idx on public.market_metrics (period);

create table if not exists public.market_import_runs (
  id bigint generated always as identity primary key,
  dataset text not null,
  records_upserted integer not null,
  ran_at timestamptz not null default now(),
  note text
);

alter table public.market_sources enable row level security;
alter table public.market_metrics enable row level security;
alter table public.market_import_runs enable row level security;
-- Intentionally NO policies: anon/authenticated roles get nothing.
-- Service role bypasses RLS and is the only accessor (server routes only).

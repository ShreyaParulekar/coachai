-- Expand market_metrics geography/currency coverage for global labour data.
-- geo now accepts any ISO 3166-1 alpha-2 code (plus legacy 'ROW' cohort).
-- currency accepts any ISO 4217 alpha-3 code (plus null).

alter table public.market_metrics drop constraint if exists market_metrics_geo_check;
alter table public.market_metrics
  add constraint market_metrics_geo_check check (geo = 'ROW' or geo ~ '^[A-Z]{2}$');

alter table public.market_metrics drop constraint if exists market_metrics_currency_check;
alter table public.market_metrics
  add constraint market_metrics_currency_check check (currency is null or currency ~ '^[A-Z]{3}$');

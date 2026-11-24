import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SourceList } from "@/components/data/SourceList";
import { InsightsExperience } from "@/components/industry/InsightsExperience";
import { MarketTrends } from "@/components/industry/MarketTrends";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Starfield } from "@/components/ui/Starfield";
import { sectorTotals, surveyMeta } from "@/data/industry";
import { employment } from "@/data/market/cohorts";
import { getSources } from "@/data/sources";
import { wbLabour } from "@/data/market/metrics";

export const metadata: Metadata = {
  title: "Industry Insights",
  description:
    "Explore India's industries and 400+ careers, compare salary, skills and employment data with every figure linked to its source — gaps marked, never guessed.",
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "explore", label: "Career Explorer" },
  { id: "trends", label: "Market Trends" },
  { id: "sources", label: "Sources" },
];

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-panel border border-border bg-surface p-5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-3xl font-medium tracking-[-0.02em] text-fg tabular-nums">{value}</dd>
      <dd className="text-xs text-muted">{note}</dd>
    </div>
  );
}

export default function IndustryInsightsPage() {
  const totals = sectorTotals();
  const services = totals.find((t) => t.sector === "Services");
  const ict = employment.sections.find((s) => s.code === "J");
  const wbPoints = wbLabour.services_share.points;
  const latest = wbPoints[wbPoints.length - 1];
  const first = wbPoints[0];

  return (
    <>
      {/* 1. Hero — same visual language as SkillLens */}
      <section className="relative flex min-h-[52svh] items-center overflow-hidden">
        <Starfield />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/40 blur-[110px] sm:size-[440px]"
        />
        <Container className="relative flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <p className="flex animate-fade-up flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-surface p-1 text-xs sm:text-sm">
            <span className="rounded-full bg-brand px-3 py-1 text-fg">Industry Insights</span>
            <span className="px-2 text-fg-strong">Verified market data for every career</span>
          </p>
          <h1 className="animate-fade-up text-[44px] leading-[1.05] font-medium tracking-[-0.03em] [animation-delay:80ms] sm:text-[56px] lg:text-[64px]">
            Understand the job market before you choose
          </h1>
          <p className="max-w-[560px] animate-fade-up text-base leading-relaxed text-fg-soft [animation-delay:160ms] sm:text-lg">
            Search 400+ careers, see salary, skills and employment data where it genuinely exists, and compare
            careers side by side — every figure linked to its source.
          </p>
          <div className="flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:240ms]">
            <ButtonLink href="#explore">
              <span className="inline-flex items-center gap-1.5">
                Explore Careers <ArrowDown aria-hidden="true" className="size-4" />
              </span>
            </ButtonLink>
            <ButtonLink href="#trends" variant="secondary">
              Market Trends
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* 2. India at a glance */}
      <section id="overview" aria-labelledby="overview-title" className="scroll-mt-24 py-12">
        <Container className="flex flex-col gap-6">
          <SectionHeader
            as="h2"
            align="left"
            title="India at a glance"
            description="Employment across India by industry — official statistics, not career-level estimates."
          />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat
              label={`Employed persons, ${employment.year}`}
              value={`${(employment.total / 1000).toFixed(1)} M`}
              note="ILOSTAT, from PLFS"
            />
            <Stat
              label="Working in services"
              value={services ? `${(services.share * 100).toFixed(1)}%` : "Unavailable"}
              note="ISIC sections G–T, ILOSTAT"
            />
            <Stat
              label="Information and communication"
              value={ict ? `${(ict.employed_thousands / 1000).toFixed(1)} M` : "Unavailable"}
              note="Employed in ISIC section J"
            />
            <Stat
              label="Developers surveyed in India"
              value={surveyMeta.indiaRespondents.toLocaleString("en-IN")}
              note="Employed professionals, SO 2025"
            />
          </dl>
          <div className="grid gap-4 md:grid-cols-3">
            {totals.map((t) => (
              <div key={t.sector} className="rounded-panel border border-border bg-surface p-5">
                <p className="text-sm text-muted">{t.sector}</p>
                <p className="mt-1 text-xl font-medium text-fg tabular-nums">
                  {(t.value / 1000).toFixed(1)} M{" "}
                  <span className="text-sm text-muted">({(t.share * 100).toFixed(1)}%)</span>
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-fg-soft">
            <strong className="font-medium text-fg">Trend:</strong> the World Bank&apos;s modelled estimate of the
            services share of employment moved from {first.value.toFixed(1)}% in {first.year} to {latest.value.toFixed(1)}%
            in {latest.year}. The two series use different methods, so the ILOSTAT and World Bank shares are not
            identical.
          </p>
        </Container>
      </section>

      {/* 3+4+5. Career Explorer (Explore a Career / Compare Careers modes) */}
      <section id="explore" aria-labelledby="explore-title" className="scroll-mt-24 border-t border-border py-12">
        <Container className="flex flex-col gap-6">
          <SectionHeader
            as="h2"
            align="left"
            title="Career Explorer"
            description="Explore a career or compare up to three — search by name or alias, or browse industry → specialization → role. Market data appears only where a verified source exists."
          />
          <Suspense fallback={<div className="h-64 animate-pulse rounded-panel bg-surface" />}>
            <InsightsExperience />
          </Suspense>
        </Container>
      </section>

      {/* 6. Market Trends */}
      <section id="trends" aria-labelledby="trends-title" className="scroll-mt-24 border-t border-border py-12">
        <Container className="flex flex-col gap-6">
          <SectionHeader
            as="h2"
            align="left"
            title="Market Trends"
            description="Broad India and global indicators — industry and survey-cohort level, clearly separated from individual career data."
          />
          <MarketTrends />
        </Container>
      </section>

      {/* 7. Sources & Methodology */}
      <section id="sources" aria-labelledby="sources-title" className="scroll-mt-24 border-t border-border py-12">
        <Container className="flex flex-col gap-4">
          <h2 id="sources-title" className="text-2xl font-medium tracking-[-0.02em]">
            Sources &amp; methodology
          </h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-fg-soft">
            <li>Every statistic links to a registered source with publisher, period, geography, retrieval date and licence.</li>
            <li>Availability states — role-specific, industry-level, related proxy, unavailable — are shown per section and never blurred.</li>
            <li>Survey respondents are self-selected developers, not a random sample of India&apos;s workforce.</li>
            <li>Salary and skill figures cover software roles only. Other industries show employment size only.</li>
            <li>Live job-board integration exists server-side but is not currently displayed — provider coverage is insufficient for credible results.</li>
            <li>World Bank series are modelled ILO estimates; ILOSTAT employment is processed from PLFS microdata.</li>
          </ul>
          <SourceList
            sources={getSources([
              "ilostat-plfs",
              "worldbank-services",
              "worldbank-unemployment",
              "so-2025",
              "esco-classification",
            ])}
          />
          <nav aria-label="On this page" className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-fg-soft transition-colors hover:text-fg"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </Container>
      </section>
    </>
  );
}

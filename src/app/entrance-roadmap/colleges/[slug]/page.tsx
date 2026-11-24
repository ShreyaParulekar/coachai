import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SourceList } from "@/components/data/SourceList";
import { DetailSkeleton } from "@/components/entrance/DetailSkeleton";
import { SaveButton } from "@/components/entrance/SaveButton";
import { Container } from "@/components/ui/Container";
import { colleges, getCollege } from "@/data/colleges";
import { getExam } from "@/data/exams";
import { getSources } from "@/data/sources";
import { SAVED_COLLEGES_KEY } from "@/lib/entrance/useSavedList";

export function generateStaticParams() {
  return colleges.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/entrance-roadmap/colleges/[slug]">): Promise<Metadata> {
  const college = getCollege((await params).slug);
  if (!college) return { title: "College not found" };
  return { title: college.shortName, description: `Courses, accepted exams and admission process at ${college.name}.` };
}

async function CollegeDetail({ params }: { params: PageProps<"/entrance-roadmap/colleges/[slug]">["params"] }) {
  const college = getCollege((await params).slug);
  if (!college) notFound();

  return (
    <>
      <section className="border-b border-border py-12 sm:py-16">
        <Container className="flex flex-col gap-5">
          <Link
            href="/entrance-roadmap#colleges"
            className="inline-flex w-fit items-center gap-1 text-sm text-fg-soft hover:text-fg"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All colleges
          </Link>
          <p className="text-xs font-medium tracking-wide text-muted uppercase">
            {college.type} · {college.city}, {college.state}
          </p>
          <h1 className="text-[36px] leading-[1.1] font-medium tracking-[-0.03em] sm:text-[48px]">{college.name}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={college.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-card bg-brand px-4 text-sm font-medium text-fg hover:bg-brand-hover"
            >
              Official website <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <SaveButton storageKey={SAVED_COLLEGES_KEY} id={college.slug} label={college.shortName} />
          </div>
        </Container>
      </section>
      <Container className="grid gap-5 py-12 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="courses-title" className="rounded-panel border border-border bg-surface p-5 sm:p-6">
          <h2 id="courses-title" className="mb-4 text-lg font-medium">
            Courses and accepted exams
          </h2>
          <ul className="flex flex-col divide-y divide-border">
            {college.programmes.map((p) => (
              <li key={p.name} className="flex flex-col gap-2 py-3">
                <span className="text-sm text-fg-strong">{p.name}</span>
                <span className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-surface-deep px-2 py-0.5 text-muted">{p.level}</span>
                  {p.exams.map((slug) => {
                    const exam = getExam(slug);
                    return exam ? (
                      <Link
                        key={slug}
                        href={`/entrance-roadmap/exams/${slug}`}
                        className="rounded-full border border-border px-2.5 py-0.5 text-fg-soft hover:text-fg"
                      >
                        {exam.name}
                      </Link>
                    ) : null;
                  })}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="admission-title" className="rounded-panel border border-border bg-surface p-5 sm:p-6">
          <h2 id="admission-title" className="mb-4 text-lg font-medium">
            Admission criteria and selection
          </h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-fg-soft">
            {college.admission.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Seat counts, cut-offs, rankings and tuition fees are not shown because they were not verified from an
            official source for this cycle.
          </p>
        </section>
      </Container>
      <section aria-labelledby="college-sources" className="border-t border-border py-10">
        <Container className="flex flex-col gap-3">
          <h2 id="college-sources" className="text-lg font-medium">
            Sources
          </h2>
          <SourceList sources={getSources(college.sources)} compact />
        </Container>
      </section>
    </>
  );
}

export default function CollegePage({ params }: PageProps<"/entrance-roadmap/colleges/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton label="college details" />}>
      <CollegeDetail params={params} />
    </Suspense>
  );
}

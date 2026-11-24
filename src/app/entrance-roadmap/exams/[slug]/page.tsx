import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SourceList } from "@/components/data/SourceList";
import { DetailSkeleton } from "@/components/entrance/DetailSkeleton";
import { KeyDateList } from "@/components/entrance/KeyDates";
import { SaveButton } from "@/components/entrance/SaveButton";
import { Container } from "@/components/ui/Container";
import { collegesForExam } from "@/data/colleges";
import { exams, getExam } from "@/data/exams";
import { getSources } from "@/data/sources";
import { SAVED_EXAMS_KEY } from "@/lib/entrance/useSavedList";

export function generateStaticParams() {
  return exams.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/entrance-roadmap/exams/[slug]">): Promise<Metadata> {
  const exam = getExam((await params).slug);
  if (!exam) return { title: "Exam not found" };
  return { title: `${exam.name} ${exam.cycle}`, description: exam.summary };
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 rounded-panel border border-border bg-surface p-5 sm:p-6"
    >
      <h2 id={`${id}-title`} className="mb-4 text-lg font-medium text-fg">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Unavailable({ what }: { what: string }) {
  return (
    <p className="rounded-card border border-dashed border-border p-3 text-sm text-muted">
      {what} could not be verified from an official source yet. Check the official website for updates.
    </p>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-fg-soft">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

async function ExamDetail({ params }: { params: PageProps<"/entrance-roadmap/exams/[slug]">["params"] }) {
  const exam = getExam((await params).slug);
  if (!exam) notFound();
  const colleges = collegesForExam(exam.slug);

  return (
    <>
      <section className="border-b border-border py-12 sm:py-16">
        <Container className="flex flex-col gap-5">
          <Link
            href="/entrance-roadmap#exams"
            className="inline-flex w-fit items-center gap-1 text-sm text-fg-soft hover:text-fg"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All exams
          </Link>
          <p className="text-xs font-medium tracking-wide text-muted uppercase">
            {exam.streams.join(" · ")} · {exam.level} · {exam.conductingBody}
          </p>
          <h1 className="text-[36px] leading-[1.1] font-medium tracking-[-0.03em] sm:text-[48px]">{exam.fullName}</h1>
          <p className="max-w-3xl text-base leading-relaxed text-fg-soft sm:text-lg">{exam.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={exam.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-card bg-brand px-4 text-sm font-medium text-fg hover:bg-brand-hover"
            >
              Official website <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <SaveButton storageKey={SAVED_EXAMS_KEY} id={exam.slug} label={exam.name} />
          </div>
          {exam.cycleStatus === "previous" ? (
            <p
              role="note"
              className="max-w-3xl rounded-card border border-border bg-surface px-4 py-3 text-sm text-fg-soft"
            >
              These details are from the {exam.cycle} cycle, the latest published by the exam authority. The next cycle
              may differ.
            </p>
          ) : null}
          {exam.unavailable?.length ? (
            <p className="text-sm text-muted">Not yet verified: {exam.unavailable.join(", ")}.</p>
          ) : null}
        </Container>
      </section>
      <Container className="grid gap-5 py-12 lg:grid-cols-2">
        <Block id="dates" title="Important dates">
          <KeyDateList dates={exam.dates} />
        </Block>
        <Block id="eligibility" title="Eligibility">
          <Bullets items={exam.eligibility} />
        </Block>
        <Block id="pattern" title="Exam pattern">
          {exam.pattern ? (
            <dl className="flex flex-col divide-y divide-border">
              {exam.pattern.map((p) => (
                <div key={p.label} className="grid gap-1 py-2.5 sm:grid-cols-[160px_1fr] sm:gap-4">
                  <dt className="text-sm text-muted">{p.label}</dt>
                  <dd className="text-sm text-fg-strong">{p.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Unavailable what="The exam pattern" />
          )}
        </Block>
        <Block id="syllabus" title="Syllabus areas">
          {exam.syllabus ? (
            <ul className="flex flex-wrap gap-2">
              {exam.syllabus.map((s) => (
                <li key={s} className="rounded-full border border-border px-3 py-1 text-sm text-fg-soft">
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <Unavailable what="The syllabus" />
          )}
        </Block>
        <Block id="apply" title="How to apply">
          {exam.applicationSteps ? (
            <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-fg-soft">
              {exam.applicationSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          ) : (
            <Unavailable what="The application procedure" />
          )}
        </Block>
        <Block id="fees" title="Application fees">
          {exam.fees ? (
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Application fee by category</caption>
              <thead>
                <tr className="text-xs text-muted">
                  <th scope="col" className="pb-2 font-medium">
                    Category
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    Fee
                  </th>
                </tr>
              </thead>
              <tbody>
                {exam.fees.map((f) => (
                  <tr key={f.category} className="border-t border-border">
                    <td className="py-2 pr-3 text-fg-soft">{f.category}</td>
                    <td className="py-2 text-right text-fg tabular-nums">{f.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Unavailable what="The fee structure" />
          )}
          {exam.feeNote ? <p className="mt-3 text-xs text-muted">{exam.feeNote}</p> : null}
        </Block>
        <Block id="selection" title="Selection process">
          {exam.selection ? <Bullets items={exam.selection} /> : <Unavailable what="The selection process" />}
        </Block>
        <Block id="colleges" title="Participating colleges">
          {colleges.length ? (
            <ul className="flex flex-col divide-y divide-border">
              {colleges.map((c) => (
                <li key={c.slug} className="flex items-center justify-between gap-3 py-2.5">
                  <Link
                    href={`/entrance-roadmap/colleges/${c.slug}`}
                    className="text-sm font-medium text-fg hover:underline"
                  >
                    {c.shortName}
                  </Link>
                  <span className="text-xs text-muted">{c.city}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Coach AI does not list participating colleges for this exam yet.</p>
          )}
          {exam.participationNote ? <p className="mt-3 text-xs text-muted">{exam.participationNote}</p> : null}
        </Block>
      </Container>
      <section aria-labelledby="exam-sources" className="border-t border-border py-10">
        <Container className="flex flex-col gap-3">
          <h2 id="exam-sources" className="text-lg font-medium">
            Sources
          </h2>
          <SourceList sources={getSources(exam.sources)} compact />
        </Container>
      </section>
    </>
  );
}

export default function ExamPage({ params }: PageProps<"/entrance-roadmap/exams/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton label="exam details" />}>
      <ExamDetail params={params} />
    </Suspense>
  );
}

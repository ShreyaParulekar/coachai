import type { Metadata } from "next";
import { CollegeExplorer } from "@/components/entrance/CollegeExplorer";
import { ExamExplorer } from "@/components/entrance/ExamExplorer";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { exams } from "@/data/exams";

export const metadata: Metadata = {
  title: "Entrance Roadmap",
  description:
    "Discover Indian entrance exams with official eligibility, patterns, dates and fees, and explore the colleges that accept them.",
};

export default function EntranceRoadmapPage() {
  return (
    <>
      <section className="border-b border-border py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeader
            as="h1"
            align="left"
            badge="Entrance Roadmap"
            title="Find the right entrance exam and the colleges behind it"
            description="Eligibility, exam patterns, dates and fees taken from official bulletins and exam websites. Anything we could not verify is marked as unavailable."
          />
          <nav aria-label="On this page" className="flex flex-wrap gap-2">
            {[
              ["#exams", "Exams"],
              ["#colleges", "Colleges"],
              ["#self-entrance", "Self College Entrance"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-fg-soft transition-colors hover:text-fg"
              >
                {label}
              </a>
            ))}
          </nav>
        </Container>
      </section>
      <section id="exams" aria-labelledby="exams-title" className="scroll-mt-24 py-14">
        <Container className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="exams-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              Explore exams
            </h2>
            <p className="text-fg-soft">Search, filter, save exams to revisit, or tick up to three to compare.</p>
          </div>
          <ExamExplorer />
        </Container>
      </section>
      <section id="colleges" aria-labelledby="colleges-title" className="scroll-mt-24 py-14">
        <Container className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="colleges-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              Explore colleges
            </h2>
            <p className="text-fg-soft">
              Colleges and programmes named in official exam brochures. This is a starting list, not a ranking.
            </p>
          </div>
          <CollegeExplorer />
        </Container>
      </section>
      <section id="sources" aria-labelledby="sources-title" className="scroll-mt-24 border-t border-border py-14">
        <Container className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-fg-soft">
            All information and resources are collected from official examination authorities and institution websites.
            Updates are incorporated when new official notifications, dates, syllabi and admission information are published.
            Always check the official website for the latest notification before applying.
          </p>
        </Container>
      </section>
    </>
  );
}

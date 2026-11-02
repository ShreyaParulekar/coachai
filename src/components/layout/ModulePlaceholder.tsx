import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { GlowOrbs } from "@/components/ui/GlowOrbs";
import { SectionHeader } from "@/components/ui/SectionHeader";

type Props = { badge: string; title: string; description: string; features: string[] };

/** Temporary page body for modules that are scheduled for later milestones. */
export function ModulePlaceholder({ badge, title, description, features }: Props) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <GlowOrbs className="opacity-60" />
      <Container className="relative flex flex-col items-center gap-12">
        <SectionHeader as="h1" badge={badge} title={title} description={description} />
        <Card glow="bottom" className="w-full max-w-2xl p-6 sm:p-8">
          <p className="mb-4 text-sm font-medium tracking-wide text-accent uppercase">In development</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[15px] text-fg-strong">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </Card>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </Container>
    </section>
  );
}

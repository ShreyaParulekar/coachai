import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

type Props = { title: string; description: string; cta: { label: string; href: string } };

/** Closing call-to-action card with the Framer diagonal purple glow. */
export function CtaPanel({ title, description, cta }: Props) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-5 rounded-panel border border-border px-6 py-14 text-center glow-diagonal sm:px-12 sm:py-16">
          <h2 className="max-w-[520px] text-[28px] leading-[1.15] font-medium tracking-[-0.03em] text-balance sm:text-[40px]">
            {title}
          </h2>
          <p className="max-w-[440px] text-base leading-relaxed text-fg-soft">{description}</p>
          <ButtonLink href={cta.href} className="mt-2">
            <span className="inline-flex items-center gap-1.5">
              {cta.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

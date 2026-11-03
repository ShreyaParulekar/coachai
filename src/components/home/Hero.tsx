import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Starfield } from "@/components/ui/Starfield";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Starfield />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-[2%] size-[320px] rounded-full bg-brand/45 blur-[110px] sm:size-[420px] lg:left-[12%]"
      />
      <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 lg:py-20">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-[560px] animate-fade-up text-[40px] leading-[1.1] font-medium tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[64px] xl:text-[70px]">
            Discover Your Ideal Career Path with AI
          </h1>
          <p className="max-w-[520px] animate-fade-up text-base leading-relaxed text-fg-soft [animation-delay:120ms] sm:text-lg">
            Explore career possibilities, discover the skills you need, and plan your next steps with Coach AI.
          </p>
          <div className="flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:240ms]">
            <ButtonLink href="/skilllens" size="lg">
              <span className="inline-flex items-center gap-1.5">
                Explore your career roadmap
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </ButtonLink>
            <ButtonLink href="/entrance-roadmap" size="lg" variant="secondary">
              Explore entrance exams
            </ButtonLink>
          </div>
        </div>
        <div className="animate-fade-up [animation-delay:200ms]">
          <HeroVideo />
        </div>
      </Container>
    </section>
  );
}

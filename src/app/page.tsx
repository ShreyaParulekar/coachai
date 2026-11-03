import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlowOrbs } from "@/components/ui/GlowOrbs";
import { Starfield } from "@/components/ui/Starfield";

export default function HomePage() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      <Starfield />
      <GlowOrbs />
      <Container className="relative flex flex-col items-center gap-6 py-24 text-center">
        <h1 className="max-w-3xl animate-fade-up text-[40px] leading-[1.1] font-medium tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[70px]">
          Discover Your Ideal Career Path with AI
        </h1>
        <p className="max-w-xl animate-fade-up text-base text-fg-soft [animation-delay:120ms] sm:text-lg">
          Explore career possibilities, discover the skills you need, and plan your next steps with Coach AI.
        </p>
        <div className="flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:240ms]">
          <ButtonLink href="/skilllens" size="lg">
            Start SkillLens
          </ButtonLink>
          <ButtonLink href="/entrance-roadmap" size="lg" variant="secondary">
            Explore entrance exams
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

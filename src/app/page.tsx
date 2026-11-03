import { Benefits } from "@/components/home/Benefits";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { FaqSection } from "@/components/ui/FaqSection";
import { homeFaqs } from "@/content/faqs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Process />
      <Benefits />
      <FaqSection items={homeFaqs} description="Quick answers about how Coach AI works." />
      <CtaPanel
        title="Start Planning Your Next Step Today"
        description="You don't need every answer today. Start exploring your options and discover what you can work towards next."
        cta={{ label: "Explore your career roadmap", href: "/skilllens" }}
      />
    </>
  );
}

import { Accordion, type FaqItem } from "./Accordion";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function FaqSection({ items, description }: { items: FaqItem[]; description: string }) {
  return (
    <section id="faqs" className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-12">
        <Reveal>
          <SectionHeader badge="FAQs" title="We’ve Got the Answers You’re Looking For" description={description} />
        </Reveal>
        <Reveal className="w-full max-w-[780px]">
          <Accordion items={items} />
        </Reveal>
      </Container>
    </section>
  );
}

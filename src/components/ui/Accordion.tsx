"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export type FaqItem = { question: string; answer: string };

/** FAQ accordion: one item open at a time, keyboard and screen-reader accessible. */
export function Accordion({ items, className }: { items: FaqItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ul className={cn("flex w-full flex-col gap-3", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li
            key={item.question}
            className={cn(
              "overflow-hidden rounded-[6px] border border-border bg-border-faint transition-colors",
              isOpen && "border-border-soft glow-bottom",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-[15px] font-medium text-fg sm:px-5"
              >
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className={cn("size-4 shrink-0 transition-transform duration-300", isOpen && "rotate-180")}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 pb-5 text-[15px] leading-relaxed text-fg-soft sm:px-5"
            >
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

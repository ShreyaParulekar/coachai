import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "./Badge";

type Props = {
  badge?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  align?: "center" | "left";
  className?: string;
};

export function SectionHeader({ badge, title, description, as: Heading = "h2", align = "center", className }: Props) {
  return (
    <div
      className={cn(
        "flex max-w-[720px] flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {badge ? <Badge>{badge}</Badge> : null}
      <Heading
        className={cn(
          "font-medium tracking-[-0.03em] text-balance",
          Heading === "h1"
            ? "text-[40px] leading-[1.1] sm:text-[56px] lg:text-[70px]"
            : "text-[28px] leading-[1.15] sm:text-[40px] lg:text-[50px]",
        )}
      >
        {title}
      </Heading>
      {description ? <p className="text-base leading-relaxed text-fg-soft sm:text-lg">{description}</p> : null}
    </div>
  );
}

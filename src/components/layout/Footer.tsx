import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerCompany, footerTools, siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-base font-medium text-fg">{title}</h2>
      <ul className="flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[15px] text-fg-soft transition-colors hover:text-fg">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-48"
        style={{
          background: "radial-gradient(50% 50% at 50% 3.4%, rgba(129, 74, 200, 0.3) 0%, rgba(0, 0, 0, 0) 100%)",
        }}
      />
      <Container className="relative grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex max-w-sm flex-col gap-4">
          <Logo />
          <p className="text-[15px] leading-relaxed text-fg-soft">
            Explore careers, understand skill gaps and plan entrance-exam preparation with verified information and
            AI-assisted guidance.
          </p>
        </div>
        <FooterColumn title="Our Tools" links={footerTools} />
        <FooterColumn title="Coach AI" links={footerCompany} />
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-col gap-2 py-5 text-sm text-fg-soft sm:flex-row sm:items-center sm:justify-between">
          <p>Made by {siteConfig.author}</p>
          <p>© {siteConfig.name}. All rights reserved.</p>
        </Container>
      </div>
    </footer>
  );
}

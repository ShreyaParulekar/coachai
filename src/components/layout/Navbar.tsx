"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { mainNav, primaryCta } from "@/lib/site";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  // Menu state is tied to the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-14"
      >
        <Logo />

        <ul className="hidden items-center gap-1 whitespace-nowrap lg:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "rounded-card px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-surface",
                  isActive(pathname, item.href) ? "text-fg" : "text-fg-strong",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="ml-3">
            <ButtonLink href={primaryCta.href} size="sm" className="h-10 px-4 text-[15px]">
              {primaryCta.label}
            </ButtonLink>
          </li>
        </ul>

        <button
          type="button"
          className="relative -mr-2 flex size-11 items-center justify-center rounded-card lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-4 w-7">
            <span
              className={cn(
                "absolute left-0 block h-0.5 w-full bg-fg transition-all duration-300",
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute top-1/2 left-0 block h-0.5 w-full -translate-y-1/2 bg-fg transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 block h-0.5 w-full bg-fg transition-all duration-300",
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
              )}
            />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg px-5 pt-4 pb-10 lg:hidden"
      >
        <ul className="flex flex-col">
          {mainNav.map((item) => (
            <li key={item.href} className="border-b border-border">
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="block py-4 text-lg font-medium text-fg-strong hover:text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={primaryCta.href} size="lg" className="mt-8 w-full">
          {primaryCta.label}
        </ButtonLink>
      </div>
    </header>
  );
}

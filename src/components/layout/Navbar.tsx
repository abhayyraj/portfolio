"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { SoundToggle } from "@/components/layout/SoundToggle";

const NAV_ITEMS = [
  { href: "/", code: "00", label: "MAIN HUB", accent: "cyan" as const },
  { href: "/video-editing", code: "01", label: "VIDEO EDIT", accent: "amber" as const },
  { href: "/frontend", code: "02", label: "FRONTEND", accent: "coral" as const },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={() => {
            if (pathname === "/") {
              window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            }
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-pop"
        >
          <span className="flex h-9 min-w-9 items-center justify-center border-2 border-cyan-pop bg-elevated px-2 font-arcade text-xs font-bold text-cyan-pop shadow-[3px_3px_0_rgba(103,199,204,0.35)] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            {PORTFOLIO_PROFILE.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-arcade text-xs tracking-wider text-alabaster sm:text-sm">
              {PORTFOLIO_PROFILE.name.toUpperCase()}
            </span>
            <span className="block font-mono text-[11px] text-mint-pop">
              ● {PORTFOLIO_PROFILE.status}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Portfolio Stages" className="flex flex-wrap items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            const activeStyles =
              item.accent === "amber"
                ? "border-amber-pop bg-amber-pop/15 text-amber-pop shadow-[3px_3px_0_rgba(232,165,91,0.35)]"
                : item.accent === "coral"
                  ? "border-coral-pop bg-coral-pop/15 text-coral-pop shadow-[3px_3px_0_rgba(229,122,132,0.35)]"
                  : "border-cyan-pop bg-cyan-pop/15 text-cyan-pop shadow-[3px_3px_0_rgba(103,199,204,0.35)]";

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (isActive) {
                    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
                  }
                }}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 border-2 px-3 py-1.5 font-arcade text-[11px] tracking-wide transition-all sm:text-xs ${
                  isActive
                    ? activeStyles
                    : "border-ink bg-surface text-lavender hover:border-alabaster/70 hover:text-alabaster"
                }`}
              >
                <span className="font-mono text-[10px] opacity-75">[{item.code}]</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
          <SoundToggle />
        </nav>
      </div>
    </header>
  );
}

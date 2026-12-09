import Link from "next/link";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink bg-surface/90">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-1">
          <p className="font-arcade text-xs tracking-wider text-gold-pop">
            {`${PORTFOLIO_PROFILE.name.toUpperCase()} // ARCADE PORTFOLIO ENGINE`}
          </p>
          <p className="font-mono text-xs text-lavender">
            BUILD STATUS: PHASE 02 OF 04 COMPLETE · NEXT.JS + TYPESCRIPT + TAILWIND
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <Link
            href="/"
            className="border border-ink bg-elevated px-2.5 py-1 text-lavender transition-colors hover:border-cyan-pop hover:text-cyan-pop"
          >
            HUB
          </Link>
          <Link
            href="/video-editing"
            className="border border-ink bg-elevated px-2.5 py-1 text-lavender transition-colors hover:border-amber-pop hover:text-amber-pop"
          >
            STAGE 01
          </Link>
          <Link
            href="/frontend"
            className="border border-ink bg-elevated px-2.5 py-1 text-lavender transition-colors hover:border-coral-pop hover:text-coral-pop"
          >
            STAGE 02
          </Link>
        </div>
      </div>
    </footer>
  );
}

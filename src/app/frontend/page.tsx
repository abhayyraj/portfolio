import Link from "next/link";
import { FRONTEND_PROJECTS } from "@/data/portfolio";

export default function FrontendPage() {
  return (
    <section className="retro-card-cyan space-y-6 p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
        <span className="border-2 border-coral-pop bg-coral-pop/15 px-3 py-1 font-arcade text-xs text-coral-pop">
          STAGE 02 // FRONTEND DEVELOPMENT
        </span>
        <span className="font-mono text-xs text-cyan-pop">
          RESERVED FOR STEP 03 BUILD
        </span>
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-alabaster sm:text-4xl">
          Frontend Engineering Arcade
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-lavender">
          This route (<code className="bg-canvas px-1.5 py-0.5 font-mono text-cyan-pop">/frontend</code>)
          is wired into the Step 1 App Shell. In <strong className="text-alabaster">Step 3</strong>,
          we will build your interactive frontend projects showcase, stack breakdown, and live
          demo/repository cards here.
        </p>
      </div>

      <div className="border-2 border-ink bg-elevated p-4 font-mono text-xs sm:max-w-sm">
        <p className="text-coral-pop">STAGED PROJECT SLOTS</p>
        <p className="mt-1 text-2xl font-bold text-alabaster">{FRONTEND_PROJECTS.length}</p>
        <p className="mt-1 text-lavender">Configured in src/data/portfolio.ts</p>
      </div>

      <div>
        <Link
          href="/"
          className="retro-btn bg-cyan-pop px-4 py-2 font-arcade text-xs font-bold text-canvas"
        >
          ← RETURN TO MAIN HUB
        </Link>
      </div>
    </section>
  );
}

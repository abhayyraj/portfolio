import Link from "next/link";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function HeroProfile() {
  return (
    <section className="retro-card-cyan relative overflow-hidden p-6 sm:p-10">
      {/* Top arcade status strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
        <span className="inline-flex items-center gap-2 border-2 border-mint-pop bg-mint-pop/10 px-3 py-1 font-arcade text-[11px] text-mint-pop sm:text-xs">
          <span className="h-2 w-2 bg-mint-pop" />
          {"PLAYER DOSSIER // MAIN HUB"}
        </span>
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-lavender">
          <span className="border border-ink bg-elevated px-2.5 py-0.5 text-gold-pop">
            ORIGIN: {PORTFOLIO_PROFILE.origin.toUpperCase()}
          </span>
          <span className="border border-ink bg-elevated px-2.5 py-0.5 text-cyan-pop">
            NIT AGARTALA ALUM
          </span>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-center">
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="font-arcade text-xs tracking-widest text-amber-pop">
              {`${PORTFOLIO_PROFILE.playerTag} · PRESS START TO EXPLORE`}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-alabaster sm:text-5xl">
              {PORTFOLIO_PROFILE.name}
            </h1>
            <p className="font-arcade text-sm text-cyan-pop sm:text-base">
              {PORTFOLIO_PROFILE.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            {PORTFOLIO_PROFILE.bio}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#skill-levels"
              className="retro-btn bg-amber-pop px-4 py-2.5 font-arcade text-xs font-bold text-canvas sm:text-sm"
            >
              ▼ SELECT SKILL LEVEL
            </a>
            <Link
              href="/video-editing"
              className="retro-btn bg-elevated px-4 py-2.5 font-arcade text-xs text-coral-pop sm:text-sm"
            >
              ▶ VIDEO EDITING
            </Link>
            <Link
              href="/frontend"
              className="retro-btn bg-elevated px-4 py-2.5 font-arcade text-xs text-cyan-pop sm:text-sm"
            >
              ◆ FRONTEND DEV
            </Link>
          </div>
        </div>

        {/* Character Card HUD */}
        <aside className="border-2 border-amber-pop bg-elevated p-5 shadow-[4px_4px_0_rgba(232,165,91,0.28)]">
          <div className="flex items-center justify-between border-b-2 border-ink pb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center border-2 border-gold-pop bg-canvas font-arcade text-sm font-bold text-gold-pop">
                {PORTFOLIO_PROFILE.initials}
              </div>
              <div>
                <p className="font-arcade text-xs text-alabaster">CHARACTER CARD</p>
                <p className="font-mono text-[11px] text-mint-pop">CLASS: DEV + EDITOR</p>
              </div>
            </div>
            <span className="border border-coral-pop bg-coral-pop/15 px-2 py-0.5 font-arcade text-[10px] text-coral-pop">
              LVL 2+
            </span>
          </div>

          <dl className="mt-4 space-y-2.5 font-mono text-xs sm:text-sm">
            <div className="flex items-center justify-between gap-4 border-b border-ink/70 pb-2">
              <dt className="text-lavender">DEGREE</dt>
              <dd className="text-right font-semibold text-alabaster">B.Tech ECE</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-ink/70 pb-2">
              <dt className="text-lavender">COLLEGE</dt>
              <dd className="text-right font-semibold text-cyan-pop">NIT Agartala</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-ink/70 pb-2">
              <dt className="text-lavender">SOFTWARE DEV</dt>
              <dd className="text-right font-semibold text-amber-pop">Amdocs · 2+ Yrs</dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-ink/70 pb-2">
              <dt className="text-lavender">DATA ANNOTATOR</dt>
              <dd className="text-right font-semibold text-gold-pop">2 Months</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-lavender">LANGUAGES</dt>
              <dd className="text-right font-semibold text-mint-pop">Hindi · English</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

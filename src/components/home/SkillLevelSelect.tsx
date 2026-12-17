import Link from "next/link";
import { SKILL_LEVELS } from "@/data/portfolio";

function StageIcon({ slug }: { slug: "/video-editing" | "/frontend" }) {
  if (slug === "/video-editing") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-7 w-7 text-amber-pop"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" stroke="currentColor" strokeWidth="2" />
        <path d="M2 9H22" stroke="currentColor" strokeWidth="2" />
        <path d="M6 5L9 9M12 5L15 9M18 5L21 9" stroke="currentColor" strokeWidth="2" />
        <path d="M10 12L15 14.5L10 17V12Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-7 w-7 text-cyan-pop"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10L5 12.5L8 15" stroke="currentColor" strokeWidth="2" />
      <path d="M16 10L19 12.5L16 15" stroke="currentColor" strokeWidth="2" />
      <path d="M13 9L11 16" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function SkillLevelSelect() {
  return (
    <section id="skill-levels" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-4">
        <div>
          <p className="font-arcade text-xs text-amber-pop">
            {"03 // WORLD MAP — MAIN SKILL STAGES"}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
            Select Your Skill Level
          </h2>
        </div>
        <span className="border border-cyan-pop bg-cyan-pop/10 px-3 py-1 font-arcade text-[10px] text-cyan-pop sm:text-xs">
          CLICK ANY STAGE TO OPEN PAGE
        </span>
      </div>

      {/* Retro Game Level Path */}
      <div className="relative grid gap-6 md:grid-cols-2">
        {/* Visual pixel connector between Level 01 & Level 02 on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 hidden w-8 -translate-x-1/2 -translate-y-1/2 border-t-4 border-dashed border-gold-pop/70 md:block"
        />

        {SKILL_LEVELS.map((level) => {
          const isAmber = level.accent === "amber";
          const cardClasses = isAmber
            ? "border-amber-pop shadow-[5px_5px_0_rgba(232,165,91,0.28)] hover:shadow-[7px_7px_0_rgba(232,165,91,0.45)]"
            : "border-cyan-pop shadow-[5px_5px_0_rgba(103,199,204,0.28)] hover:shadow-[7px_7px_0_rgba(103,199,204,0.45)]";
          const stagePillClasses = isAmber
            ? "border-amber-pop bg-amber-pop text-canvas"
            : "border-cyan-pop bg-cyan-pop text-canvas";
          const ctaClasses = isAmber
            ? "border-amber-pop bg-amber-pop/15 text-amber-pop group-hover:bg-amber-pop group-hover:text-canvas"
            : "border-cyan-pop bg-cyan-pop/15 text-cyan-pop group-hover:bg-cyan-pop group-hover:text-canvas";
          const xpBarColor = isAmber ? "bg-amber-pop" : "bg-cyan-pop";

          return (
            <Link
              key={level.slug}
              href={level.slug}
              className={`group relative flex flex-col justify-between border-2 bg-surface p-6 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-pop ${cardClasses}`}
            >
              <div className="space-y-4">
                {/* Level Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`border px-2.5 py-1 font-arcade text-xs font-bold ${stagePillClasses}`}>
                      {level.stageCode}
                    </span>
                    <span className="font-mono text-xs text-lavender">{level.levelBadge}</span>
                  </div>
                  <span className="border border-gold-pop bg-gold-pop/15 px-2.5 py-0.5 font-arcade text-[11px] text-gold-pop">
                    {level.rank}
                  </span>
                </div>

                {/* Title + Retro Cartridge Icon */}
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-ink bg-elevated">
                    <StageIcon slug={level.slug} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-alabaster sm:text-2xl">
                      {level.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-lavender">{level.subtitle}</p>
                  </div>
                </div>

                {/* Level XP Progress */}
                <div className="space-y-1.5 border border-ink bg-canvas/80 p-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-lavender">MASTERY XP</span>
                    <span className="text-gold-pop">{level.xpPercent}% CHARGED</span>
                  </div>
                  <div className="h-2.5 w-full border border-ink bg-elevated">
                    <div
                      className={`h-full ${xpBarColor}`}
                      style={{ width: `${level.xpPercent}%` }}
                    />
                  </div>
                </div>

                {/* Skill Loadout Chips */}
                <div className="flex flex-wrap gap-2">
                  {level.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="border border-ink bg-elevated px-2.5 py-1 font-mono text-xs text-alabaster"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Press Start CTA Footer */}
              <div
                className={`mt-6 flex items-center justify-between border-2 px-4 py-2.5 font-arcade text-xs transition-colors ${ctaClasses}`}
              >
                <span>{level.questObjective}</span>
                <span aria-hidden="true" className="text-sm transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

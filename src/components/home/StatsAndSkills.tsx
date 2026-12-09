import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const SEGMENT_COUNT = 10;

export function StatsAndSkills() {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-arcade text-xs text-mint-pop">
            {"02 // ATTRIBUTES & INVENTORY"}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
            Languages &amp; General Skills
          </h2>
        </div>
        <span className="font-mono text-xs text-lavender">
          COMMUNICATION + CROSS-DISCIPLINARY CRAFT
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Languages with RPG Segmented XP Bars */}
        <div className="retro-card p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-ink pb-2">
            <h3 className="font-arcade text-xs tracking-wider text-mint-pop sm:text-sm">
              LANGUAGE PROFICIENCY
            </h3>
            <span className="font-mono text-[11px] text-lavender">COMMS MODULE</span>
          </div>

          <div className="space-y-5">
            {PORTFOLIO_PROFILE.languages.map((lang) => {
              const filledSegments = Math.round((lang.levelPercent / 100) * SEGMENT_COUNT);
              const barColor = lang.accent === "mint" ? "bg-mint-pop" : "bg-cyan-pop";
              const tagColor =
                lang.accent === "mint"
                  ? "border-mint-pop bg-mint-pop/15 text-mint-pop"
                  : "border-cyan-pop bg-cyan-pop/15 text-cyan-pop";

              return (
                <div key={lang.name} className="space-y-2 border-2 border-ink bg-elevated/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg font-bold text-alabaster">{lang.name}</span>
                      <span className={`border px-2 py-0.5 font-arcade text-[10px] ${tagColor}`}>
                        {lang.proficiencyLabel}
                      </span>
                    </div>
                    <span className="font-arcade text-xs text-gold-pop">{lang.xpTag}</span>
                  </div>

                  {/* Segmented retro RPG meter */}
                  <div
                    role="progressbar"
                    aria-label={`${lang.name} proficiency: ${lang.proficiencyLabel}`}
                    aria-valuenow={lang.levelPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="grid grid-cols-10 gap-1.5 bg-canvas p-1.5 border border-ink"
                  >
                    {Array.from({ length: SEGMENT_COUNT }).map((_, index) => (
                      <span
                        key={index}
                        className={`h-3 transition-colors ${
                          index < filledSegments ? barColor : "bg-ink/40"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="font-mono text-xs text-lavender">{lang.details}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* General Skills Inventory */}
        <div className="retro-card flex flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-ink pb-2">
              <h3 className="font-arcade text-xs tracking-wider text-gold-pop sm:text-sm">
                OTHER GENERAL SKILLS
              </h3>
              <span className="font-mono text-[11px] text-lavender">ALL-CLASS PASSIVES</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {PORTFOLIO_PROFILE.generalSkills.map((skill) => (
                <div
                  key={skill.label}
                  className="flex flex-col justify-between gap-2 border-2 border-ink bg-elevated/70 p-3.5"
                >
                  <span className="self-start border border-gold-pop/60 bg-gold-pop/10 px-2 py-0.5 font-arcade text-[10px] text-gold-pop">
                    [{skill.category}]
                  </span>
                  <p className="text-sm font-semibold text-alabaster">{skill.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 border-t border-ink pt-3 font-mono text-xs text-lavender">
            Ready to inspect specialized stages? Select a primary skill level directly below.
          </p>
        </div>
      </div>
    </section>
  );
}

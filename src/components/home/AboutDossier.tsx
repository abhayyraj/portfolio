import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const INTEREST_COLORS = {
  amber: "border-amber-pop text-amber-pop bg-amber-pop/10",
  coral: "border-coral-pop text-coral-pop bg-coral-pop/10",
  cyan: "border-cyan-pop text-cyan-pop bg-cyan-pop/10",
  mint: "border-mint-pop text-mint-pop bg-mint-pop/10",
  gold: "border-gold-pop text-gold-pop bg-gold-pop/10",
} as const;

export function AboutDossier() {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-arcade text-xs text-coral-pop">
            {"01 // PLAYER BACKGROUND"}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
            Experience, Education &amp; Interests
          </h2>
        </div>
        <span className="font-mono text-xs text-lavender">
          QUEST LOG &amp; EQUIPPED PASSIVES
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        {/* Experience + Education Quest Log */}
        <div className="space-y-4">
          <div className="retro-card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-ink pb-2">
              <h3 className="font-arcade text-xs tracking-wider text-cyan-pop sm:text-sm">
                CAREER QUEST LOG
              </h3>
              <span className="font-mono text-[11px] text-lavender">VERIFIED TRACKS</span>
            </div>

            <div className="space-y-4">
              {PORTFOLIO_PROFILE.experience.map((job) => {
                const badgeClass =
                  job.accent === "cyan"
                    ? "border-cyan-pop bg-cyan-pop/15 text-cyan-pop"
                    : "border-amber-pop bg-amber-pop/15 text-amber-pop";

                return (
                  <article
                    key={`${job.organization}-${job.role}`}
                    className="border-2 border-ink bg-elevated/80 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-base font-bold text-alabaster sm:text-lg">
                          {job.role}
                        </h4>
                        <p className="font-mono text-xs text-gold-pop">{job.organization}</p>
                      </div>
                      <span className={`border px-2.5 py-0.5 font-arcade text-[10px] ${badgeClass}`}>
                        {job.duration}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-lavender">
                      {job.summary}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="retro-card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-ink pb-2">
              <h3 className="font-arcade text-xs tracking-wider text-coral-pop sm:text-sm">
                EDUCATION RECORD
              </h3>
              <span className="font-mono text-[11px] text-lavender">ACADEMIC</span>
            </div>

            {PORTFOLIO_PROFILE.education.map((edu) => (
              <article
                key={edu.institution}
                className="border-2 border-coral-pop/50 bg-elevated/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-alabaster sm:text-lg">
                    {edu.degree}
                  </h4>
                  <span className="border border-gold-pop bg-gold-pop/15 px-2.5 py-0.5 font-arcade text-[10px] text-gold-pop">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-cyan-pop">{edu.institution}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-lavender">{edu.highlights}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Interests Cartridge Rack */}
        <div className="retro-card flex flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-ink pb-2">
              <h3 className="font-arcade text-xs tracking-wider text-amber-pop sm:text-sm">
                INTERESTS // PASSIVE BUFFS
              </h3>
              <span className="font-mono text-[11px] text-mint-pop">
                {PORTFOLIO_PROFILE.interests.length} EQUIPPED
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-lavender">
              Outside software and editing timelines, these keep my sense of timing, strategy,
              and visual storytelling sharp:
            </p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {PORTFOLIO_PROFILE.interests.map((interest) => (
                <div
                  key={interest.name}
                  className="flex items-center justify-between gap-3 border-2 border-ink bg-elevated p-3 transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border-2 font-mono text-base ${INTEREST_COLORS[interest.accent]}`}
                      aria-hidden="true"
                    >
                      {interest.glyph}
                    </span>
                    <span className="font-semibold text-alabaster">{interest.name}</span>
                  </div>
                  <span className="border border-ink bg-canvas px-2 py-0.5 font-arcade text-[10px] text-lavender">
                    {interest.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-ink pt-3 font-mono text-xs text-lavender">
            <span className="text-gold-pop">BONUS SYNERGY:</span> Music &amp; cinema fuel edit
            pacing; chess &amp; table tennis sharpen split-second decisions.
          </div>
        </div>
      </div>
    </section>
  );
}

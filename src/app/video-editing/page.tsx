import type { Metadata } from "next";
import Link from "next/link";
import { CERTIFICATES, EDITING_SPECS, VIDEO_PROJECTS } from "@/data/portfolio";
import { VideoShowcaseClient } from "@/components/video/VideoShowcaseClient";

export const metadata: Metadata = {
  title: "Video Editing & Certificates",
  description:
    "Edited videos, post-production workflow, and Google Drive certificates vault by Abhay Raj Dwivedi.",
};

export default function VideoEditingPage() {
  return (
    <div className="space-y-12">
      {/* Stage 01 Header */}
      <section className="retro-card-amber space-y-5 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-2 border-amber-pop bg-amber-pop px-3 py-1 font-arcade text-xs font-bold text-canvas">
              STAGE 01
            </span>
            <span className="font-arcade text-xs text-amber-pop">
              {"VIDEO EDITING // SHOWREEL & CERTIFICATES"}
            </span>
          </div>
          <Link
            href="/#skill-levels"
            className="border border-ink bg-elevated px-3 py-1 font-arcade text-[10px] text-lavender transition-colors hover:border-cyan-pop hover:text-cyan-pop sm:text-xs"
          >
            ← LEVEL SELECT
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-alabaster sm:text-4xl">
              Video Editing &amp; Post-Production
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-lavender">
              Story-driven cuts, retention pacing, color grading, and sound design. Watch
              curated highlight previews right inside the player or jump to full-length exports
              and verified certificates.
            </p>
          </div>

          <aside className="border-2 border-ink bg-elevated p-4 font-mono text-xs">
            <p className="font-arcade text-[11px] text-gold-pop">VIEWING HIGHLIGHTS</p>
            <ul className="mt-2.5 space-y-1.5 text-lavender">
              <li>● Instant highlight previews &amp; Shorts stream inline</li>
              <li>● Full cuts &amp; channel uploads open on Drive or YouTube</li>
              <li>● Course &amp; craft certificates vaulted below</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Client Interactive Certificates Vault + Edited Videos Gallery */}
      <VideoShowcaseClient videos={VIDEO_PROJECTS} certificates={CERTIFICATES} />

      {/* Editing Craft Specs */}
      <section className="space-y-5">
        <div>
          <p className="font-arcade text-xs text-coral-pop">{"02 // EDITING TOOLKIT"}</p>
          <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
            Post-Production Capabilities
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {EDITING_SPECS.map((spec) => (
            <article key={spec.name} className="retro-card space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-alabaster sm:text-lg">{spec.name}</h3>
                <span className="font-arcade text-xs text-amber-pop">
                  {spec.levelPercent}%
                </span>
              </div>
              <div className="h-2.5 w-full border border-ink bg-canvas">
                <div
                  className="h-full bg-amber-pop"
                  style={{ width: `${spec.levelPercent}%` }}
                />
              </div>
              <p className="text-sm leading-relaxed text-lavender">{spec.focus}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {spec.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-ink bg-elevated px-2.5 py-0.5 font-mono text-xs text-gold-pop"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

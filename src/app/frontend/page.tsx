import type { Metadata } from "next";
import Link from "next/link";
import { FRONTEND_PROJECTS, FRONTEND_SKILLS } from "@/data/portfolio";
import { FrontendShowcaseClient } from "@/components/frontend/FrontendShowcaseClient";

export const metadata: Metadata = {
  title: "Frontend Development",
  description:
    "Frontend builds, Next.js/React/TypeScript stack, and enterprise software engineering experience by Abhay Raj Dwivedi.",
};

export default function FrontendPage() {
  return (
    <div className="space-y-12">
      {/* Stage 02 Header */}
      <section className="retro-card-cyan space-y-5 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border-2 border-cyan-pop bg-cyan-pop px-3 py-1 font-arcade text-xs font-bold text-canvas">
              STAGE 02
            </span>
            <span className="font-arcade text-xs text-cyan-pop">
              {"FRONTEND DEVELOPMENT // ENGINEERING & UI"}
            </span>
          </div>
          <Link
            href="/#skill-levels"
            className="border border-ink bg-elevated px-3 py-1 font-arcade text-[10px] text-lavender transition-colors hover:border-amber-pop hover:text-amber-pop sm:text-xs"
          >
            ← LEVEL SELECT
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-alabaster sm:text-4xl">
              Frontend Engineering &amp; Software Craft
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-lavender">
              Combining <strong className="text-alabaster">2+ years of enterprise software development at Amdocs</strong>{" "}
              and an <strong className="text-alabaster">ECE degree from NIT Agartala</strong> with
              modern React, Next.js App Router, TypeScript, and intentional color-theory UI design.
            </p>
          </div>

          <aside className="border-2 border-ink bg-elevated p-4 font-mono text-xs">
            <p className="font-arcade text-[11px] text-mint-pop">ENGINEERING FOUNDATION</p>
            <ul className="mt-2.5 space-y-1.5 text-lavender">
              <li>● Production software lifecycle @ Amdocs (2+ yrs)</li>
              <li>● Precision quality workflows (Data Annotator)</li>
              <li>● Component systems, TypeScript &amp; CSS architecture</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Frontend Skill Matrix */}
      <section className="space-y-5">
        <div>
          <p className="font-arcade text-xs text-coral-pop">{"01 // FRONTEND SKILL MATRIX"}</p>
          <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
            Core Stack &amp; Capabilities
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {FRONTEND_SKILLS.map((skill) => (
            <article key={skill.name} className="retro-card space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="border border-gold-pop/70 bg-gold-pop/10 px-2 py-0.5 font-arcade text-[10px] text-gold-pop">
                  {skill.category}
                </span>
                <span className="font-arcade text-xs text-cyan-pop">{skill.levelPercent}%</span>
              </div>
              <h3 className="text-base font-bold text-alabaster sm:text-lg">{skill.name}</h3>
              <div className="h-2.5 w-full border border-ink bg-canvas">
                <div
                  className="h-full bg-cyan-pop"
                  style={{ width: `${skill.levelPercent}%` }}
                />
              </div>
              <p className="text-sm leading-relaxed text-lavender">{skill.notes}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Frontend Showcase */}
      <FrontendShowcaseClient projects={FRONTEND_PROJECTS} />
    </div>
  );
}

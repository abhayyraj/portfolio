"use client";

import { useState } from "react";
import type { FrontendProject } from "@/data/portfolio";

interface FrontendShowcaseClientProps {
  projects: FrontendProject[];
}

type FrontendFilter = "All" | FrontendProject["category"];

const FRONTEND_CATEGORIES: FrontendFilter[] = [
  "All",
  "Next.js / React",
  "TypeScript",
  "UI / Design Systems",
];

export function FrontendShowcaseClient({ projects }: FrontendShowcaseClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<FrontendFilter>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-arcade text-xs text-cyan-pop">
            {"02 // PROJECTS ARCADE"}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-alabaster sm:text-3xl">
            Frontend Builds &amp; Case Studies
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter frontend projects by category"
          className="flex flex-wrap gap-2"
        >
          {FRONTEND_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`border-2 px-3 py-1.5 font-arcade text-[10px] transition-colors sm:text-xs ${
                  isSelected
                    ? "border-cyan-pop bg-cyan-pop text-canvas"
                    : "border-ink bg-surface text-lavender hover:border-cyan-pop/70 hover:text-alabaster"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="retro-card p-6 font-mono text-sm text-lavender">
          No projects listed in this category yet. Select{" "}
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="text-cyan-pop underline underline-offset-4"
          >
            All
          </button>{" "}
          to view featured work.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isLiveBuild = project.statusTag === "LIVE BUILD";

            return (
              <article
                key={project.id}
                className="retro-card flex flex-col justify-between p-5 sm:p-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="border border-cyan-pop/70 bg-cyan-pop/15 px-2 py-0.5 font-arcade text-[10px] text-cyan-pop">
                      {project.category}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-arcade text-[10px] ${
                        isLiveBuild
                          ? "border-mint-pop bg-mint-pop/15 text-mint-pop"
                          : "border-ink bg-elevated text-lavender"
                      }`}
                    >
                      {project.statusTag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-alabaster sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-lavender">{project.summary}</p>
                  </div>

                  <ul className="space-y-1.5 border border-ink bg-canvas/80 p-3 font-mono text-xs text-lavender">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="text-mint-pop" aria-hidden="true">
                          ✓
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink bg-elevated px-2.5 py-0.5 font-mono text-xs text-gold-pop"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-ink pt-4">
                  {project.isPlaceholder ? (
                    <span className="font-mono text-xs text-lavender">
                      ● CASE STUDY COMING SOON
                    </span>
                  ) : (
                    <span className="border border-mint-pop/60 bg-mint-pop/10 px-3 py-1 font-arcade text-[10px] text-mint-pop">
                      ● ACTIVE ON THIS SITE
                    </span>
                  )}

                  {!project.isPlaceholder && project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="retro-btn bg-cyan-pop px-3 py-1.5 font-arcade text-[11px] font-bold text-canvas"
                    >
                      LIVE DEMO ↗
                    </a>
                  )}
                  {!project.isPlaceholder && project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="retro-btn bg-elevated px-3 py-1.5 font-arcade text-[11px] text-alabaster"
                    >
                      CODE ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

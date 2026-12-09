import Link from "next/link";
import { CERTIFICATES, VIDEO_PROJECTS } from "@/data/portfolio";

export default function VideoEditingPage() {
  return (
    <section className="retro-card-amber space-y-6 p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
        <span className="border-2 border-amber-pop bg-amber-pop/15 px-3 py-1 font-arcade text-xs text-amber-pop">
          STAGE 01 // VIDEO EDITING
        </span>
        <span className="font-mono text-xs text-gold-pop">
          RESERVED FOR STEP 03 BUILD
        </span>
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-alabaster sm:text-4xl">
          Video Editing Showreel &amp; Certificates Vault
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-lavender">
          This route (<code className="bg-canvas px-1.5 py-0.5 font-mono text-amber-pop">/video-editing</code>)
          is wired into the Step 1 App Shell so navigation works cleanly right away. In{" "}
          <strong className="text-alabaster">Step 3</strong>, we will build category filters, a
          retro CRT video player modal powered by Google Drive links, and your certificates vault.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border-2 border-ink bg-elevated p-4 font-mono text-xs">
          <p className="text-amber-pop">STAGED VIDEO SLOTS</p>
          <p className="mt-1 text-2xl font-bold text-alabaster">{VIDEO_PROJECTS.length}</p>
          <p className="mt-1 text-lavender">Ready in src/data/portfolio.ts</p>
        </div>
        <div className="border-2 border-ink bg-elevated p-4 font-mono text-xs">
          <p className="text-mint-pop">STAGED CERTIFICATE SLOTS</p>
          <p className="mt-1 text-2xl font-bold text-alabaster">{CERTIFICATES.length}</p>
          <p className="mt-1 text-lavender">Parsed via src/lib/gdrive.ts</p>
        </div>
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

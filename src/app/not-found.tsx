import Link from "next/link";

export default function NotFound() {
  return (
    <section className="retro-card-amber mx-auto max-w-2xl space-y-6 p-6 text-center sm:p-10">
      <div className="inline-block border-2 border-coral-pop bg-coral-pop/15 px-3 py-1 font-arcade text-xs text-coral-pop">
        {"ERROR 404 // UNCHARTED SECTOR"}
      </div>

      <div className="space-y-3">
        <p className="font-arcade text-4xl text-amber-pop sm:text-6xl">404</p>
        <h1 className="text-2xl font-bold text-alabaster sm:text-3xl">
          Stage Not Found — Insert Coin to Continue
        </h1>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-lavender sm:text-base">
          The route you requested isn&apos;t loaded on this cartridge. Jump back to the Main
          Hub or pick one of the active skill stages below.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="retro-btn bg-cyan-pop px-4 py-2.5 font-arcade text-xs font-bold text-canvas"
        >
          ◀ RETURN TO MAIN HUB
        </Link>
        <Link
          href="/video-editing"
          className="retro-btn bg-elevated px-4 py-2.5 font-arcade text-xs text-amber-pop"
        >
          ▶ STAGE 01: VIDEO EDITING
        </Link>
        <Link
          href="/frontend"
          className="retro-btn bg-elevated px-4 py-2.5 font-arcade text-xs text-coral-pop"
        >
          ◆ STAGE 02: FRONTEND
        </Link>
      </div>
    </section>
  );
}

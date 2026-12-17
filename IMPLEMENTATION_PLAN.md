# Retro Portfolio — 4-Step Implementation Plan

This document lives inside the project folder as your step-by-step reference while we build **Abhay Raj Dwivedi's** stylistic-retro Next.js portfolio.

---

## 1. Architecture & Technology Stack

| Layer | Technology | Role in This Project |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16 (App Router)** | Uses folders under `src/app/` as URL routes (`/`, `/video-editing`, `/frontend`). Components are Server Components by default for speed and SEO, with Client Components (`'use client'`) only where browser interactivity is needed. |
| **Language** | **TypeScript** | Strictly types profile info, languages, skill levels, Google Drive videos, and certificates (`src/data/portfolio.ts`) so missing properties or broken shapes fail at build time instead of runtime. |
| **Styling** | **Tailwind CSS v4 + CSS Variables** | Combines utility classes with semantic custom properties (`--bg-canvas`, `--accent-cyan`, `--accent-amber`, etc.) in `src/app/globals.css`. |
| **Typography** | **`next/font/google`** | Automatically downloads and self-hosts `Silkscreen` (arcade headers), `Space Grotesk` (readable UI/body), and `IBM Plex Mono` (stats & badges) with zero layout shift. |
| **Media & Certs** | **Google Drive Parser (`src/lib/gdrive.ts`)** | Converts standard Google Drive share links (`file/d/<ID>/view`, `open?id=<ID>`) into embeddable `/preview` URLs plus direct fallback links. |

---

## 2. Color Theory System ("Warm Cassette Studio")

Built on a **low-glare Split-Complementary harmony** and the **60–30–10 balance rule** so vibrant retro tones remain effortless on the eyes:

- **60% Dominant Warm Matte Slate:** Espresso-Slate (`#1C1B22`), Dusk Surface (`#25232E`), Cassette Panel (`#2F2C3A`), paired with Warm Parchment (`#EFE9DC`) and Soft Lavender-Grey (`#B9B1C4`) text.
- **30% Analogous Warm Retro Accents:** Cassette Amber (`#E8A55B`), Dusty Terracotta (`#E57A84`), and Warm Marigold (`#E7C873`) for Stage 01 (Video Editing) and warm creative focus.
- **10% Calm Complementary Cool Pop:** Retro Seafoam Teal (`#67C7CC`) and Phosphor Sage (`#6FD4A0`) for CTAs, active HUD borders, XP bars, and Stage 02 (Frontend Development).

---

## 3. Four-Step Build Phases

### Step 1 — Foundation, Retro Design System & App Shell *(Completed)*
- **Built:**
  - Scaffolded Next.js App Router + TypeScript + Tailwind CSS v4 project.
  - Configured `next/font/google` and CRT Sunset Arcade color tokens (`src/app/globals.css`, `src/app/layout.tsx`).
  - Built persistent HUD navigation (`src/components/layout/Navbar.tsx`) and footer (`src/components/layout/Footer.tsx`).
  - Created centralized typed data (`src/data/portfolio.ts`) and Google Drive link parser (`src/lib/gdrive.ts`).
- **Concepts Learned:** `src/app/` routing, Root Layout (`layout.tsx`), Server vs. Client Components (`'use client'` + `usePathname()` inside `<Suspense>`), CSS variables with `@theme inline`, and separating data from UI.

---

### Step 2 — Main Hub Page: Bio, Education, Interests, Languages & "Level Select" *(Completed)*
- **Built:**
  - Modular home page components in `src/components/home/`:
    - `HeroProfile.tsx`: Introduction for **Abhay Raj Dwivedi**, role, software dev & editing narrative, and quick player HUD card.
    - `AboutDossier.tsx`: Work experience (**2+ yrs Software Developer at Amdocs**, **2 mos Data Annotator**), Education (**B.Tech in ECE, NIT Agartala**), and Interests (**Music, Chess, Table Tennis, Movies, Reading Books**).
    - `StatsAndSkills.tsx`: Segmented RPG XP bars for **Languages** (**Hindi — Native**, **English — Fluent written & spoken**) + **General Skills** inventory.
    - `SkillLevelSelect.tsx`: Video game level stage selector at the bottom of `/` with interactive `<Link>` cartridges for **Level 01: Video Editing** (`/video-editing`) and **Level 02: Frontend Development** (`/frontend`).
- **Concepts Learned:** Modular component composition, typed TypeScript `props`, Next.js `<Link>` client-side routing & prefetching, `.map()` list rendering, and responsive CSS Grid layouts.

---

### Step 3 — Dedicated Skill Pages (`/video-editing` & `/frontend`) + Google Drive Integration *(Completed)*
- **Built:**
  - **`src/components/shared/DrivePreviewModal.tsx`**: Shared `'use client'` modal supporting both Google Drive `/preview` video embeds and PDF/image certificates, with `Escape` key closing, scroll locking, external fallback link, and setup instructions for unlinked sample slots.
  - **`src/app/video-editing/page.tsx` + `src/components/video/VideoShowcaseClient.tsx`**: Post-production specs, category-filtered video showcase (`Reels / Shorts`, `YouTube / Long-Form`, `Motion / Edits`, `Commercial`), and Google Drive **Certificates Vault**.
  - **`src/app/frontend/page.tsx` + `src/components/frontend/FrontendShowcaseClient.tsx`**: Frontend capabilities matrix tying in your Amdocs & NIT Agartala foundation plus stack-filtered project cards.
- **Concepts Learned:** Multi-route App Router directories, `'use client'` interactive state (`useState` / `useEffect`), lazy `<iframe>` Drive embeds, accessible `role="dialog"` modals (`Escape` key + backdrop close).

---

### Step 4 — Interactive Polish, Retro Micro-FX, SEO & Deployment *(Completed)*
- **Built:**
  - **`src/lib/retroAudio.ts` + `src/components/layout/SoundToggle.tsx`**: Muted-by-default Web Audio 8-bit click & power-on chime toggle wired into `Navbar.tsx` (zero extra audio files).
  - **`src/app/not-found.tsx`**: Custom retro 404 screen (`"ERROR 404 // UNCHARTED SECTOR"`) with return buttons to `/`, `/video-editing`, and `/frontend`.
  - **`src/app/icon.svg` + Per-Route `metadata`**: Custom Warm Cassette Studio SVG favicon and `Metadata` exports (`title.template`, OpenGraph tags, keywords) in `layout.tsx`, `video-editing/page.tsx`, and `frontend/page.tsx`.
  - **Empty-State Guards**: Safe fallbacks for empty filter categories across both skill pages.
- **Concepts Learned:** Next.js file conventions (`not-found.tsx`, `icon.svg`), Metadata API (`title.template` + `openGraph`), Web Audio API in Client Components, and static/dynamic production verification (`npm run build`).

---

## 4. Go-Live Checklist (Google Drive & Vercel)

1. **Google Drive Links (`src/data/portfolio.ts`):**
   - For each video and certificate on Google Drive, click **Share → General access → Anyone with the link (Viewer)**.
   - Paste the share link into `VIDEO_PROJECTS` or `CERTIFICATES` and set `isPlaceholder: false`.
2. **Frontend Projects (`src/data/portfolio.ts`):**
   - Replace `fe-02` / `fe-03` sample slots with your own live demo URLs and GitHub repositories, and set `isPlaceholder: false`.
3. **Deploy to Vercel:**
   - Push this repo to GitHub, import it in [Vercel](https://vercel.com/new), keep the default Next.js build settings (`npm run build`), and deploy.

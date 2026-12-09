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

## 2. Color Theory System ("CRT Sunset Arcade")

Built on a **Split-Complementary harmony** and the **60–30–10 balance rule**:

- **60% Dominant Dark Canvas:** CRT Obsidian (`#110E1B`), Cabinet Surface (`#1B1729`), Elevated Panel (`#26203A`), with Warm Alabaster (`#F7F1E3`) and Muted Lavender (`#B4ABC9`) text for crisp contrast without harsh glare.
- **30% Analogous Warmth:** Arcade Amber (`#FF9F1C`), Synth Coral (`#FF4D8D`), and Retro Gold (`#F4D35E`) for creative highlights and Stage 01 (Video Editing).
- **10% Complementary Electric Pop:** Electric Cyan (`#00E5FF`) and Phosphor Mint (`#38F2AF`) sitting directly across the color wheel from Amber/Coral for CTAs, active HUD borders, XP progress bars, and Stage 02 (Frontend Development).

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

### Step 3 — Dedicated Skill Pages (`/video-editing` & `/frontend`) + Google Drive Integration *(Up Next)*
- **To Build:**
  - **`src/app/video-editing/page.tsx`**:
    - Category filters (`All`, `Reels / Shorts`, `YouTube / Long-Form`, `Motion / Edits`, `Commercial`).
    - Retro CRT monitor cards opening a lazy-loaded Google Drive `/preview` video player modal + "Open in Drive" link.
    - **Certificates Vault** displaying video editing & technical certificates linked via Google Drive with a lightbox/modal previewer.
  - **`src/app/frontend/page.tsx`**:
    - Interactive project showcase cards (tech stack badges, architecture highlights, live demo / repo links) + frontend engineering skills matrix.
- **Concepts Covered:** Multi-route App Router directories, `'use client'` interactive state (`useState` / `useEffect`), lazy `<iframe>` Drive embeds, accessible modals (`Escape` key + backdrop close).

---

### Step 4 — Interactive Polish, Retro Micro-FX, SEO & Deployment *(Queued)*
- **To Build:**
  - Optional muted-by-default 8-bit Web Audio hover/click synth toggle.
  - Custom `src/app/not-found.tsx` ("404 // STAGE NOT FOUND — INSERT COIN").
  - Per-page SEO metadata (`export const metadata`), OpenGraph tags, and retro SVG favicon (`src/app/icon.svg`).
  - Accessibility & mobile audit, Google Drive sharing permissions guide (*"Anyone with the link → Viewer"*), and Vercel deployment checklist.
- **Concepts Covered:** Next.js file conventions (`not-found.tsx`, `icon.svg`), Metadata API, Web Audio API in Client Components, and production static/dynamic build verification (`npm run build`).

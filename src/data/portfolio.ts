export interface LanguageSkill {
  name: string;
  proficiencyLabel: string;
  details: string;
  levelPercent: number;
  xpTag: string;
  accent: "mint" | "cyan";
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  highlights: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  duration: string;
  summary: string;
  accent: "cyan" | "amber";
}

export interface InterestItem {
  name: string;
  tag: string;
  glyph: string;
  accent: "amber" | "coral" | "cyan" | "mint" | "gold";
}

export interface SkillLevelTrack {
  slug: "/video-editing" | "/frontend";
  stageCode: string;
  levelBadge: string;
  title: string;
  subtitle: string;
  rank: string;
  xpPercent: number;
  accent: "amber" | "cyan";
  highlights: string[];
  questObjective: string;
}

export interface VideoProject {
  id: string;
  title: string;
  category: "Reels / Shorts" | "YouTube / Long-Form" | "Motion / Edits" | "Commercial";
  duration: string;
  role: string;
  tools: string[];
  driveUrl: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "Video Editing" | "Frontend" | "General";
  driveUrl: string;
  isPlaceholder?: boolean;
}

export interface FrontendProject {
  id: string;
  title: string;
  stack: string[];
  summary: string;
  liveUrl?: string;
  repoUrl?: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export const PORTFOLIO_PROFILE = {
  firstName: "Abhay",
  middleName: "Raj",
  lastName: "Dwivedi",
  name: "Abhay Raj Dwivedi",
  initials: "ARD",
  playerTag: "ABHAY_RD",
  role: "Software Developer & Video Editor",
  tagline:
    "ECE graduate from NIT Agartala & ex-Amdocs developer blending production engineering rigor with kinetic video storytelling and retro-modern frontend craft.",
  origin: "North India",
  status: "OPEN FOR PROJECTS",
  bio: "I am Abhay Raj Dwivedi—an Electronics & Communication Engineering graduate from NIT Agartala with 2+ years of industry experience as a Software Developer at Amdocs and hands-on precision experience as a Data Annotator. Outside code, I cut engaging video edits and sharpen my creative instincts through music, chess, table tennis, cinema, and reading.",
  education: [
    {
      degree: "Bachelor's Degree in Electronics & Communication Engineering",
      institution: "NIT Agartala (National Institute of Technology Agartala)",
      period: "Graduate",
      highlights:
        "Built a strong analytical foundation in engineering systems, signal logic, and technical problem-solving.",
    },
  ] satisfies EducationItem[],
  experience: [
    {
      role: "Software Developer",
      organization: "Amdocs",
      duration: "2+ Years",
      summary:
        "Engineered and maintained enterprise-scale software systems, collaborating across teams to ship reliable production features and resolve complex bugs.",
      accent: "cyan",
    },
    {
      role: "Data Annotator",
      organization: "Data Annotation & Quality",
      duration: "2 Months",
      summary:
        "Delivered high-accuracy structured annotations and quality checks—honing sharp visual attention to detail that directly carries into frame-accurate editing.",
      accent: "amber",
    },
  ] satisfies ExperienceItem[],
  interests: [
    { name: "Music", tag: "AUDIO", glyph: "♫", accent: "coral" },
    { name: "Chess", tag: "STRATEGY", glyph: "♞", accent: "cyan" },
    { name: "Table Tennis", tag: "REFLEX", glyph: "◎", accent: "amber" },
    { name: "Movies", tag: "CINEMA", glyph: "▶", accent: "gold" },
    { name: "Reading Books", tag: "LORE", glyph: "▤", accent: "mint" },
  ] satisfies InterestItem[],
  languages: [
    {
      name: "Hindi",
      proficiencyLabel: "Native",
      details: "Native speaker from North India",
      levelPercent: 100,
      xpTag: "MAX LVL",
      accent: "mint",
    },
    {
      name: "English",
      proficiencyLabel: "Fluent",
      details: "Fluent in both written and spoken communication",
      levelPercent: 95,
      xpTag: "LVL 95",
      accent: "cyan",
    },
  ] satisfies LanguageSkill[],
  generalSkills: [
    { label: "Software Engineering (2+ Yrs)", category: "CORE" },
    { label: "Precision & Detail (Data QA)", category: "CRAFT" },
    { label: "Visual Pacing & Storytelling", category: "CREATIVE" },
    { label: "Strategic Problem Solving", category: "LOGIC" },
    { label: "Clear Written & Spoken Comms", category: "TEAM" },
    { label: "UI/UX & Color Sensibility", category: "DESIGN" },
  ],
};

export const SKILL_LEVELS: SkillLevelTrack[] = [
  {
    slug: "/video-editing",
    stageCode: "LEVEL 01",
    levelBadge: "CREATIVE TIMELINE",
    title: "Video Editing",
    subtitle:
      "Edited video showcase, pacing breakdowns, and verified certificates stored via Google Drive links.",
    rank: "RANK S",
    xpPercent: 88,
    accent: "amber",
    highlights: ["Rhythm & Pacing", "Color Grading", "Motion Cuts", "Drive Certificates"],
    questObjective: "ENTER STAGE TO WATCH EDITS & INSPECT CERTIFICATES",
  },
  {
    slug: "/frontend",
    stageCode: "LEVEL 02",
    levelBadge: "CODE ARCADE",
    title: "Frontend Development",
    subtitle:
      "Responsive React & Next.js interfaces backed by 2+ years of production software engineering at Amdocs.",
    rank: "RANK A+",
    xpPercent: 90,
    accent: "cyan",
    highlights: ["Next.js", "React & TypeScript", "Tailwind CSS", "System Rigor"],
    questObjective: "ENTER STAGE TO EXPLORE BUILDS & TECH STACK",
  },
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: "vid-01",
    title: "High-Retention Tech Hook Edit (Sample Slot)",
    category: "Reels / Shorts",
    duration: "00:48",
    role: "Lead Editor & Motion Graphics",
    tools: ["Premiere Pro", "After Effects"],
    driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID_1/view?usp=sharing",
    summary:
      "Fast kinetic captions, speed ramps, and layered riser/whoosh SFX engineered for 3-second hook retention.",
    isPlaceholder: true,
  },
  {
    id: "vid-02",
    title: "Mini Documentary Pacing Cut (Sample Slot)",
    category: "YouTube / Long-Form",
    duration: "06:15",
    role: "Story Editor & Colorist",
    tools: ["DaVinci Resolve", "Fairlight"],
    driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID_2/view?usp=sharing",
    summary:
      "Three-act narrative pacing with J/L cuts, warm teal-amber color grade, and subtle ambient score transitions.",
    isPlaceholder: true,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-01",
    title: "Video Editing & Color Grading Certificate (Sample Slot)",
    issuer: "DaVinci Resolve / Coursera / Udemy",
    year: "2026",
    category: "Video Editing",
    driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_CERT_ID_1/view?usp=sharing",
    isPlaceholder: true,
  },
  {
    id: "cert-02",
    title: "Modern Frontend Web Development (Sample Slot)",
    issuer: "Meta / freeCodeCamp",
    year: "2026",
    category: "Frontend",
    driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_CERT_ID_2/view?usp=sharing",
    isPlaceholder: true,
  },
];

export const FRONTEND_PROJECTS: FrontendProject[] = [
  {
    id: "fe-01",
    title: "Retro Arcade Portfolio Engine",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    summary:
      "This multi-stage portfolio featuring a 60-30-10 color-theory palette, modular level tracks, and embedded Google Drive previews.",
    highlights: ["App Router Architecture", "Zero-CLS Typography", "Accessible Modals"],
    isPlaceholder: true,
  },
];

export const BUILD_PHASES = [
  {
    step: "STEP 01",
    title: "Foundation, Retro Palette & App Shell",
    status: "COMPLETED" as const,
    concepts: ["App Router", "layout.tsx", "next/font/google", "CSS Variables", "Data Layer"],
  },
  {
    step: "STEP 02",
    title: "Main Hub: Bio, Education, Languages & Level Select",
    status: "COMPLETED" as const,
    concepts: ["Component Props", "next/link", "RPG Stat Bars", "Responsive Grid"],
  },
  {
    step: "STEP 03",
    title: "Skill Pages + Google Drive Video & Certificate Vault",
    status: "UP NEXT" as const,
    concepts: ["Multi-Route Pages", "'use client' State", "Drive /preview Embeds", "Modals"],
  },
  {
    step: "STEP 04",
    title: "Polish, Optional 8-Bit Audio FX, SEO & Vercel Deploy",
    status: "QUEUED" as const,
    concepts: ["Metadata API", "not-found.tsx", "Web Audio API", "Production Build"],
  },
];

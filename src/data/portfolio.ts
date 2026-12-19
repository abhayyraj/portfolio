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
  /** Paste either a YouTube / YouTube Shorts URL OR a Google Drive video URL. */
  videoUrl?: string;
  /** Google Drive full-length video link (used for "OPEN IN DRIVE" / "FULL VIDEO"). */
  driveUrl?: string;
  /** Optional short highlight clip Google Drive link (played inside the CRT modal). */
  previewDriveUrl?: string;
  /** Optional Google Drive thumbnail image link (YouTube Shorts auto-load a thumbnail if omitted). */
  thumbnailUrl?: string;
  /** Optional aspect override; YouTube Shorts URLs automatically use portrait 9:16. */
  aspect?: "landscape" | "portrait";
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
  category: "Next.js / React" | "TypeScript" | "UI / Design Systems";
  statusTag: "LIVE BUILD" | "COMING SOON" | "FEATURED";
  stack: string[];
  summary: string;
  liveUrl?: string;
  repoUrl?: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface EditingSkillSpec {
  name: string;
  focus: string;
  levelPercent: number;
  tools: string[];
}

export interface FrontendSkillTier {
  name: string;
  category: string;
  levelPercent: number;
  notes: string;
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
      "Edited videos, rhythmic pacing cuts, color grading, and verified post-production credentials.",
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

export const EDITING_SPECS: EditingSkillSpec[] = [
  {
    name: "Story Pacing & Retention Cuts",
    focus: "3-second hook framing, J/L cuts, rhythmic B-roll flow, and tight narrative beats.",
    levelPercent: 90,
    tools: ["Premiere Pro", "DaVinci Resolve"],
  },
  {
    name: "Color Grading & Tone Matching",
    focus: "Exposure balancing, skin-tone protection, and cohesive warm/cool mood grades.",
    levelPercent: 84,
    tools: ["DaVinci Resolve", "Lumetri Color"],
  },
  {
    name: "Sound Design & Audio Polish",
    focus: "Dialogue cleanup, music ducking, risers, whooshes, and beat-locked SFX layers.",
    levelPercent: 86,
    tools: ["Fairlight", "Audition"],
  },
  {
    name: "Kinetic Motion & Captions",
    focus: "Speed ramps, punch-in zooms, clean typography callouts, and UI screen motion.",
    levelPercent: 82,
    tools: ["After Effects", "Keyframes"],
  },
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: "vid-01",
    title: "Stylistic Lyric Video",
    category: "YouTube / Long-Form",
    duration: "03:02",
    role: "Solo editor",
    tools: ["Davinci Resolve"],
    driveUrl: "https://drive.google.com/file/d/1eNOMlJoADZ2W0VEV_oD6tJ2Cc9PnQSaV/view?usp=sharing",
    previewDriveUrl: "https://drive.google.com/file/d/1tlJ65xzHc8weWS1LWWAlY3sN36CPxpJy/view?usp=sharing",
    thumbnailUrl: "https://drive.google.com/file/d/1eEJbtEnfwbrwq_2K3rxIF8n3OpnKifI7/view?usp=sharing",
    summary:
      "Kinetic captioning with intentional stylistic timings and overlays, color coded for better exposure",
    isPlaceholder: false,
  },
  // Example YouTube Short — uncomment and paste your YouTube Shorts URL into videoUrl:
  {
    id: "vid-short-01",
    title: "Youtube Short Meme edit",
    category: "Reels / Shorts",
    duration: "00:26",
    role: "Solo editor",
    tools: ["DaVinci Resolve"],
    videoUrl: "https://youtube.com/shorts/WILjofOABro?si=W5gTiRpaEeuD08w-",
    summary: "Vertical short-form edit with rhythmic cuts, kinetic captions, and layered SFX.",
  },
  // {
  //   id: "vid-02",
  //   title: "Mini Documentary Pacing Cut (Sample Slot)",
  //   category: "YouTube / Long-Form",
  //   duration: "06:15",
  //   role: "Story Editor & Colorist",
  //   tools: ["DaVinci Resolve", "Fairlight"],
  //   driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID_2/view?usp=sharing",
  //   previewDriveUrl:
  //     "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_PREVIEW_ID_2/view?usp=sharing",
  //   thumbnailUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_THUMB_ID_2/view?usp=sharing",
  //   summary:
  //     "Three-act narrative pacing with J/L cuts, balanced filmic color grade, and subtle ambient score transitions.",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "vid-03",
  //   title: "App Launch & UI Motion Teaser (Sample Slot)",
  //   category: "Motion / Edits",
  //   duration: "00:38",
  //   role: "Motion & Sound Editor",
  //   tools: ["After Effects", "Premiere Pro"],
  //   driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID_3/view?usp=sharing",
  //   previewDriveUrl:
  //     "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_PREVIEW_ID_3/view?usp=sharing",
  //   thumbnailUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_THUMB_ID_3/view?usp=sharing",
  //   summary:
  //     "Rhythmic screen-capture showcase combining smooth camera pans, cursor click SFX, and kinetic typography.",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "vid-04",
  //   title: "Desk Gear Spec Commercial (Sample Slot)",
  //   category: "Commercial",
  //   duration: "00:30",
  //   role: "Editor & Colorist",
  //   tools: ["DaVinci Resolve", "Sound Design"],
  //   driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID_4/view?usp=sharing",
  //   previewDriveUrl:
  //     "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_PREVIEW_ID_4/view?usp=sharing",
  //   thumbnailUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_THUMB_ID_4/view?usp=sharing",
  //   summary:
  //     "Tight beat-matched macro cut showcasing product lighting, texture transitions, and punchy percussive audio.",
  //   isPlaceholder: true,
  // },
];

export const CERTIFICATES: CertificateItem[] = [
  // Uncomment and paste your Google Drive certificate links when ready:
  {
    id: "cert-01",
    title: "DaVinci Resolve Mastery: The Complete Video Editing Bootcamp",
    issuer: "DaVinci Resolve Mastery: The Complete Video Editing Bootcamp / Udemy",
    year: "2026",
    category: "Video Editing",
    driveUrl: "https://drive.google.com/file/d/1k8C3WU-Xvux2Y1Lggp6vbjUz4Rtm4KUo/view?usp=sharing",
  },
  // {
  //   id: "cert-02",
  //   title: "Motion Graphics & Post-Production",
  //   issuer: "Issuing Organization",
  //   year: "2026",
  //   category: "Video Editing",
  //   driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_CERT_ID_2/view?usp=sharing",
  // },
  // {
  //   id: "cert-03",
  //   title: "Frontend & Software Engineering Credential",
  //   issuer: "Platform / Issuer",
  //   year: "2026",
  //   category: "Frontend",
  //   driveUrl: "https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_CERT_ID_3/view?usp=sharing",
  // },
];

export const FRONTEND_SKILLS: FrontendSkillTier[] = [
  {
    name: "Next.js (App Router) & React",
    category: "FRAMEWORK",
    levelPercent: 88,
    notes: "Server & Client Components, modular layouts, static prerendering, and smooth client navigation.",
  },
  {
    name: "TypeScript & Clean Architecture",
    category: "LANGUAGE",
    levelPercent: 90,
    notes: "Backed by 2+ years of production software engineering rigor at Amdocs and ECE fundamentals.",
  },
  {
    name: "Tailwind CSS & Color-Theory UI",
    category: "STYLING",
    levelPercent: 86,
    notes: "Responsive grid systems, accessible contrast palettes, custom theme tokens, and micro-interactions.",
  },
  {
    name: "Debugging, QA & Edge-Case Care",
    category: "ENGINEERING",
    levelPercent: 92,
    notes: "Systematic troubleshooting honed through enterprise software releases and precision data annotation.",
  },
];

export const FRONTEND_PROJECTS: FrontendProject[] = [
  {
    id: "fe-01",
    title: "Warm Cassette Retro Portfolio",
    category: "Next.js / React",
    statusTag: "LIVE BUILD",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
    summary:
      "Multi-stage portfolio built with a warm 60-30-10 color-theory palette, video-game level navigation, and embedded media previews.",
    highlights: [
      "App Router multi-route architecture",
      "Self-hosted typography with zero layout shift",
      "Accessible CRT video & certificate preview modals",
    ],
    isPlaceholder: false,
  },
  // Uncomment and update with your additional live builds and repositories:
  // {
  //   id: "fe-02",
  //   title: "Interactive Dashboard / Web App",
  //   category: "TypeScript",
  //   statusTag: "FEATURED",
  //   stack: ["React", "TypeScript", "REST APIs"],
  //   summary: "Web application showcasing typed state management and clean UI architecture.",
  //   liveUrl: "https://example.com",
  //   repoUrl: "https://github.com/your-username/your-repo",
  //   highlights: ["Typed State Management", "Responsive Layout", "Clean Component API"],
  // },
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
    status: "COMPLETED" as const,
    concepts: ["Multi-Route Pages", "'use client' State", "Drive /preview Embeds", "Modals"],
  },
  {
    step: "STEP 04",
    title: "Polish, Optional 8-Bit Audio FX, SEO & Vercel Deploy",
    status: "COMPLETED" as const,
    concepts: ["Metadata API", "not-found.tsx", "Web Audio API", "Production Build"],
  },
];

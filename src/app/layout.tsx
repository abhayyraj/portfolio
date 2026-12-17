import type { Metadata } from "next";
import { Suspense } from "react";
import { IBM_Plex_Mono, Silkscreen, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import "./globals.css";

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--next-font-arcade",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--next-font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--next-font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PORTFOLIO_PROFILE.name} | Software Developer & Video Editor`,
    template: `%s | ${PORTFOLIO_PROFILE.name}`,
  },
  description: PORTFOLIO_PROFILE.tagline,
  keywords: [
    "Abhay Raj Dwivedi",
    "Video Editor Portfolio",
    "Frontend Developer",
    "Next.js",
    "NIT Agartala",
    "Amdocs",
  ],
  openGraph: {
    title: `${PORTFOLIO_PROFILE.name} | Software Developer & Video Editor`,
    description: PORTFOLIO_PROFILE.tagline,
    type: "website",
  },
};

function NavbarFallback() {
  return (
    <div className="h-[62px] border-b-2 border-ink bg-canvas" aria-hidden="true" />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${silkscreen.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-canvas bg-retro-grid text-alabaster selection:bg-cyan-pop selection:text-canvas">
        <div
          aria-hidden="true"
          className="crt-scanlines pointer-events-none fixed inset-0 z-50 opacity-20"
        />
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

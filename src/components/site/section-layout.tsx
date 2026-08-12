"use client";

import { ReactNode } from "react";
import { MotionProvider } from "@/components/site/motion-provider";
import { ReadingListProvider } from "@/components/site/reading-list";
import { StructuredData } from "@/components/site/structured-data";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Header } from "@/components/site/header";
import { LoadingScreen } from "@/components/site/loading-screen";
import { IntakePopup } from "@/components/site/intake-popup";
import { Footer } from "@/components/site/footer";
import { BackToTop } from "@/components/site/back-to-top";
import { CursorGlow } from "@/components/site/cursor-glow";

interface SectionLayoutProps {
  children: ReactNode;
  /** Optional JSON-LD structured data specific to this page. */
  structuredData?: ReactNode;
}

/**
 * Shared layout wrapper for dedicated section pages (/heritage, /leadership,
 * /catalogue, etc.). Provides the same chrome as the homepage — header,
 * footer, loading screen, intake popup, scroll progress, cursor glow —
 * so every page feels consistent and the intake popup appears on every
 * route (per the brand requirement).
 */
export function SectionLayout({ children, structuredData }: SectionLayoutProps) {
  return (
    <MotionProvider>
      <ReadingListProvider>
        <div className="relative min-h-screen flex flex-col bg-background text-foreground paper-grain">
          <LoadingScreen />
          <CursorGlow />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-ink focus:font-medium focus:shadow-lg"
          >
            Skip to main content
          </a>
          {structuredData ?? <StructuredData />}
          <ScrollProgress />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <IntakePopup />
        </div>
      </ReadingListProvider>
    </MotionProvider>
  );
}

export default SectionLayout;

import type { Metadata } from "next";
import { CursorGlow } from "@/components/site/cursor-glow";
import { MotionProvider } from "@/components/site/motion-provider";
import { ReadingListProvider } from "@/components/site/reading-list";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { BackToTop } from "@/components/site/back-to-top";
import { LoadingScreen } from "@/components/site/loading-screen";
import { IntakePopup } from "@/components/site/intake-popup";
import { Dashboard } from "@/components/site/dashboard";

export const metadata: Metadata = {
  title: "Author Dashboard — Claude Publishing",
  description:
    "Your Claude Publishing author dashboard. Submit your manuscript, track editorial pipeline status, view royalty projections, and follow your recommended next steps.",
  keywords: [
    "Claude Publishing dashboard",
    "author dashboard",
    "manuscript submission",
    "editorial pipeline",
    "KDP status",
    "royalty projection",
  ],
  alternates: {
    canonical: "https://claudepublishing.com/dashboard",
  },
  openGraph: {
    title: "Author Dashboard — Claude Publishing",
    description:
      "Submit your manuscript, track editorial pipeline status, and view royalty projections.",
    siteName: "Claude Publishing",
    type: "website",
  },
};

/**
 * /dashboard — the author & agency portal.
 *
 * Gated by an editorial intake form (persisted via localStorage
 * `cp-intake-completed`). After intake, the dashboard reveals a
 * manuscript upload dropzone, a 5-stage editorial pipeline status,
 * a book summary card, a royalty projection chart, a recommended
 * next-steps checklist, and a sidebar of quick links.
 *
 * The page shares the same chrome (Header / Footer / CursorGlow /
 * ScrollProgress / BackToTop) and intro animation (LoadingScreen) as
 * the marketing site, plus the IntakePopup so the cross-site popup
 * appears on dashboard loads as well.
 */
export default function DashboardPage() {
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
          <div aria-live="polite" aria-atomic="true" className="sr-only" />
          <ScrollProgress />
          <Header />
          <main id="main-content" className="flex-1 pt-16 sm:pt-20">
            <Dashboard />
          </main>
          <Footer />
          <BackToTop />
          <IntakePopup />
        </div>
      </ReadingListProvider>
    </MotionProvider>
  );
}

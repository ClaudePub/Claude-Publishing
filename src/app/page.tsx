import { MotionProvider } from "@/components/site/motion-provider";
import { ReadingListProvider } from "@/components/site/reading-list";
import { StructuredData } from "@/components/site/structured-data";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Header } from "@/components/site/header";
import { AnnouncementBar } from "@/components/site/announcement-bar";
import { Hero } from "@/components/site/hero";
import { PartnershipsMarquee } from "@/components/site/marquee";
import { BookShowcase } from "@/components/site/book-showcase";
import { Pricing } from "@/components/site/pricing";
import { Newsletter } from "@/components/site/newsletter";
import { Footer } from "@/components/site/footer";
import { LoadingScreen } from "@/components/site/loading-screen";
import { IntakePopup } from "@/components/site/intake-popup";
import { CursorGlow } from "@/components/site/cursor-glow";
import { BackToTop } from "@/components/site/back-to-top";
import { Fleuron } from "@/components/site/fleuron";
import Link from "next/link";
import {
  BookOpen,
  Users,
  GitBranch,
  Cpu,
  Trophy,
  Newspaper,
  HelpCircle,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";

const EXPLORE_CARDS = [
  {
    href: "/heritage",
    label: "Heritage",
    description: "From Claude Kendall & Co. (1923) to today.",
    icon: BookOpen,
  },
  {
    href: "/leadership",
    label: "Editors",
    description: "The people who edit your manuscript.",
    icon: Users,
  },
  {
    href: "/process",
    label: "Process",
    description: "Our three-pass editorial protocol.",
    icon: GitBranch,
  },
  {
    href: "/technology",
    label: "Technology",
    description: "AI-assisted analysis alongside human editors.",
    icon: Cpu,
  },
  {
    href: "/case-studies",
    label: "Case Studies",
    description: "How we work with ghostwriting agencies.",
    icon: Trophy,
  },
  {
    href: "/journal",
    label: "Journal",
    description: "Editorial notes and craft articles.",
    icon: Newspaper,
  },
  {
    href: "/faq",
    label: "FAQ",
    description: "Common questions about our process.",
    icon: HelpCircle,
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    description: "Submit and track your manuscript.",
    icon: LayoutDashboard,
  },
] as const;

export default function Home() {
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
          <StructuredData />
          <ScrollProgress />
          <Header />
          <AnnouncementBar />
          <main id="main-content" className="flex-1">
            {/* 1. Hero */}
            <Hero />

            {/* 2. Tools we build on (honest marquee) */}
            <PartnershipsMarquee />

            {/* 3. Catalogue — the core product */}
            <BookShowcase />

            <Fleuron variant="rule" />

            {/* 4. Explore — grid linking to dedicated section pages */}
            <section
              aria-labelledby="explore-heading"
              className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20"
            >
              <div className="max-w-2xl">
                <h2
                  id="explore-heading"
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-foreground"
                >
                  Explore the imprint
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Everything you need to know about how we edit, publish, and
                  distribute books for Amazon KDP.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EXPLORE_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <Link
                      key={card.href}
                      href={card.href}
                      className="group relative flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-gold/40 hover:shadow-[0_8px_30px_-12px_rgba(27,27,27,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-foreground/70 transition-colors group-hover:bg-gold/10 group-hover:text-gold">
                          <Icon className="size-4.5" strokeWidth={1.5} />
                        </span>
                        <ArrowRight className="size-4 text-foreground/30 transition-all duration-300 group-hover:text-gold group-hover:translate-x-0.5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-medium text-foreground">
                          {card.label}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <Fleuron variant="dot" />

            {/* 5. Pricing */}
            <Pricing />

            <Fleuron variant="rule" />

            {/* 6. Newsletter + CTA */}
            <Newsletter />
          </main>
          <Footer />
          <BackToTop />
          <IntakePopup />
        </div>
      </ReadingListProvider>
    </MotionProvider>
  );
}

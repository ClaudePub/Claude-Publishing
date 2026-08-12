import { CursorGlow } from "@/components/site/cursor-glow";
import { MotionProvider } from "@/components/site/motion-provider";
import { ReadingListProvider } from "@/components/site/reading-list";
import { StructuredData } from "@/components/site/structured-data";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Header } from "@/components/site/header";
import { AnnouncementBar } from "@/components/site/announcement-bar";
import { Hero } from "@/components/site/hero";
import { PartnershipsMarquee } from "@/components/site/marquee";
import { Testimonials } from "@/components/site/testimonials";
import { Leadership } from "@/components/site/leadership";
import { HeritageLineage } from "@/components/site/heritage-lineage";
import { LoadingScreen } from "@/components/site/loading-screen";
import { IntakePopup } from "@/components/site/intake-popup";
import { TeamRoster } from "@/components/site/team-roster";
import { HeritageTimeline } from "@/components/site/heritage-timeline";
import { Milestones } from "@/components/site/milestones";
import { Process } from "@/components/site/process";
import { Distribution } from "@/components/site/distribution";
import { Technology } from "@/components/site/technology";
import { Stats } from "@/components/site/stats";
import { GlobalReach } from "@/components/site/global-reach";
import { BookShowcase } from "@/components/site/book-showcase";
import { RecommendationQuiz } from "@/components/site/recommendation-quiz";
import { AuthorSpotlight } from "@/components/site/author-spotlight";
import { EditorsLetter } from "@/components/site/editors-letter";
import { Journal } from "@/components/site/journal";
import { AwardsPress } from "@/components/site/awards-press";
import { CaseStudies } from "@/components/site/case-studies";
import { ManuscriptSubmit } from "@/components/site/manuscript-submit";
import { ManuscriptEstimator } from "@/components/site/manuscript-estimator";
import { FounderQuote } from "@/components/site/founder-quote";
import { Pricing } from "@/components/site/pricing";
import { FAQ } from "@/components/site/faq";
import { Newsletter } from "@/components/site/newsletter";
import { Footer } from "@/components/site/footer";
import { Fleuron } from "@/components/site/fleuron";
import { BackToTop } from "@/components/site/back-to-top";
import { EditorialConcierge } from "@/components/site/editorial-concierge";
import { LazySection } from "@/components/site/lazy-section";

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
            <Hero />
            <PartnershipsMarquee />
            <Fleuron variant="rule" />
            <Testimonials />
            <Leadership />
            <HeritageLineage />
            <Fleuron variant="dot" />
            <TeamRoster />
            <HeritageTimeline />
            <Milestones />
            <Process />
            <FounderQuote />
            <Distribution />
            <Technology />
            <Stats />
            <Fleuron variant="dot" />
            <GlobalReach />
            <BookShowcase />
            <RecommendationQuiz />
            <AuthorSpotlight />
            <Fleuron variant="ornate" />
            <EditorsLetter />
            <LazySection minHeight="400px">
              <Journal />
            </LazySection>
            <LazySection minHeight="300px">
              <AwardsPress />
            </LazySection>
            <Fleuron variant="dot" />
            <LazySection minHeight="400px">
              <CaseStudies />
            </LazySection>
            <Fleuron variant="rule" />
            <LazySection minHeight="300px">
              <ManuscriptSubmit />
            </LazySection>
            <Fleuron variant="rule" />
            <LazySection minHeight="400px">
              <ManuscriptEstimator />
            </LazySection>
            <Fleuron variant="ornate" />
            <LazySection minHeight="400px">
              <Pricing />
            </LazySection>
            <LazySection minHeight="300px">
              <FAQ />
            </LazySection>
            <LazySection minHeight="400px">
              <Newsletter />
            </LazySection>
          </main>
          <Footer />
          <BackToTop />
          <EditorialConcierge />
          <IntakePopup />
        </div>
      </ReadingListProvider>
    </MotionProvider>
  );
}

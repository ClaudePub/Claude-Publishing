import { MotionProvider } from "@/components/site/motion-provider";
import { ReadingListProvider } from "@/components/site/reading-list";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { PartnershipsMarquee } from "@/components/site/marquee";
import { Testimonials } from "@/components/site/testimonials";
import { Leadership } from "@/components/site/leadership";
import { Process } from "@/components/site/process";
import { Distribution } from "@/components/site/distribution";
import { Technology } from "@/components/site/technology";
import { Stats } from "@/components/site/stats";
import { BookShowcase } from "@/components/site/book-showcase";
import { EditorsLetter } from "@/components/site/editors-letter";
import { Journal } from "@/components/site/journal";
import { AwardsPress } from "@/components/site/awards-press";
import { CaseStudies } from "@/components/site/case-studies";
import { ManuscriptSubmit } from "@/components/site/manuscript-submit";
import { FounderQuote } from "@/components/site/founder-quote";
import { Pricing } from "@/components/site/pricing";
import { FAQ } from "@/components/site/faq";
import { Newsletter } from "@/components/site/newsletter";
import { Footer } from "@/components/site/footer";
import { Fleuron } from "@/components/site/fleuron";

export default function Home() {
  return (
    <MotionProvider>
      <ReadingListProvider>
        <div className="relative min-h-screen flex flex-col bg-background text-foreground">
          <ScrollProgress />
          <Header />
          <main className="flex-1">
            <Hero />
            <PartnershipsMarquee />
            <Fleuron variant="rule" />
            <Testimonials />
            <Leadership />
            <Process />
            <FounderQuote />
            <Distribution />
            <Technology />
            <Stats />
            <BookShowcase />
            <EditorsLetter />
            <Journal />
            <AwardsPress />
            <CaseStudies />
            <Fleuron variant="rule" />
            <ManuscriptSubmit />
            <Pricing />
            <FAQ />
            <Newsletter />
          </main>
          <Footer />
        </div>
      </ReadingListProvider>
    </MotionProvider>
  );
}

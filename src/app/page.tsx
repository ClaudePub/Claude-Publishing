import { MotionProvider } from "@/components/site/motion-provider";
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
import { Journal } from "@/components/site/journal";
import { Pricing } from "@/components/site/pricing";
import { FAQ } from "@/components/site/faq";
import { Newsletter } from "@/components/site/newsletter";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <MotionProvider>
      <div className="relative min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">
          <Hero />
          <PartnershipsMarquee />
          <Testimonials />
          <Leadership />
          <Process />
          <Distribution />
          <Technology />
          <Stats />
          <BookShowcase />
          <Journal />
          <Pricing />
          <FAQ />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}

import { MotionProvider } from "@/components/site/motion-provider";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { PartnershipsMarquee } from "@/components/site/marquee";
import { Leadership } from "@/components/site/leadership";
import { Distribution } from "@/components/site/distribution";
import { Technology } from "@/components/site/technology";
import { BookShowcase } from "@/components/site/book-showcase";
import { Stats } from "@/components/site/stats";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <MotionProvider>
      <div className="relative min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">
          <Hero />
          <PartnershipsMarquee />
          <Leadership />
          <Distribution />
          <Technology />
          <Stats />
          <BookShowcase />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}

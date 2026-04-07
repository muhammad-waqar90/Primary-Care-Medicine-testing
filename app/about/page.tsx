import { Header } from '@/components/header';
import { AboutHeroSection } from '@/components/about-hero-section';
import { EmpoweringSection } from '@/components/empowering-section';
import { GetInTouchSection } from '@/components/get-in-touch-section';
import { NewsletterSection } from '@/components/newsletter-section';
import { Footer } from '@/components/footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <AboutHeroSection />
        <EmpoweringSection />
        <NewsletterSection />
        <GetInTouchSection />
      </main>

      <Footer />
    </div>
  );
}

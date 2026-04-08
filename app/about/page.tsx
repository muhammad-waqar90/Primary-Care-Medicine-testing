import { Header } from '@/components/header';
import { AboutHeroSection } from '@/components/about-hero-section';
import { EmpoweringSection } from '@/components/empowering-section';
import { GetInTouchSection } from '@/components/get-in-touch-section';
import { NewsletterSection } from '@/components/newsletter-section';
import { Footer } from '@/components/footer';
import { ErrorBoundary } from '@/components/error-boundary';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <ErrorBoundary>
          <AboutHeroSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <EmpoweringSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <NewsletterSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <GetInTouchSection />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

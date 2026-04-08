import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { BrowseSectionsHeader } from '@/components/browse-sections-header';
import { ClinicalSection } from '@/components/clinical-section';
import { AdministrationSection } from '@/components/administration-section';
import { Footer } from '@/components/footer';
import { ErrorBoundary } from '@/components/error-boundary';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <ErrorBoundary>
          <HeroSection />
        </ErrorBoundary>

        <BrowseSectionsHeader />

        <ErrorBoundary>
          <ClinicalSection />
        </ErrorBoundary>

        <ErrorBoundary>
          <AdministrationSection />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

import dynamic from 'next/dynamic';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { BrowseSectionsHeader } from '@/components/browse-sections-header';
import { ErrorBoundary } from '@/components/error-boundary';

const ClinicalSection = dynamic(
  () => import('@/components/clinical-section').then((mod) => mod.ClinicalSection),
  { loading: () => <div className="text-center py-12">Loading...</div> }
);

const AdministrationSection = dynamic(
  () => import('@/components/administration-section').then((mod) => mod.AdministrationSection),
  { loading: () => <div className="text-center py-12">Loading...</div> }
);

const Footer = dynamic(() => import('@/components/footer').then((mod) => mod.Footer));

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main id="main-content" className="flex-1">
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

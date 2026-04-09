import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Header } from '@/components/header';
import { AboutHeroSection } from '@/components/about-hero-section';
import { ErrorBoundary } from '@/components/error-boundary';

export const metadata: Metadata = {
  title: 'About Us | Primary Care Medicine',
  description:
    "Born from first-hand clinical experience, Primary Care Medicine provides the trusted knowledge needed to empower today's healthcare workforce.",
};

const EmpoweringSection = dynamic(
  () => import('@/components/empowering-section').then((mod) => mod.EmpoweringSection),
  { loading: () => <div className="text-center py-12">Loading...</div> }
);

const NewsletterSection = dynamic(() =>
  import('@/components/newsletter-section').then((mod) => mod.NewsletterSection)
);

const GetInTouchSection = dynamic(() =>
  import('@/components/get-in-touch-section').then((mod) => mod.GetInTouchSection)
);

const Footer = dynamic(() => import('@/components/footer').then((mod) => mod.Footer));

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main id="main-content" className="flex-1">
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

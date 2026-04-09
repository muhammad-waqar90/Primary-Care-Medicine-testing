'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { HeaderWithSearch } from '@/components/header-with-search';
import { SectionAccordion } from '@/components/section-accordion';
import { ErrorBoundary } from '@/components/error-boundary';

const TableOfContentsSidebar = dynamic(() =>
  import('@/components/table-of-contents-sidebar').then((mod) => mod.TableOfContentsSidebar)
);

const ArticleCategorySidebar = dynamic(() =>
  import('@/components/article-category-sidebar').then((mod) => mod.ArticleCategorySidebar)
);

const Footer = dynamic(() => import('@/components/footer').then((mod) => mod.Footer));

export interface SubHeading {
  id: string;
  title: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  subHeadings: SubHeading[];
}

interface ArticlePageContentProps {
  articleTitle: string;
  sections: Section[];
  accentColour: string;
  categoryId: number | null;
}

export function ArticlePageContent({
  articleTitle,
  sections,
  accentColour,
  categoryId,
}: ArticlePageContentProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(sections.length > 0 ? [sections[0].id] : [])
  );

  const toggleSection = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setExpandedIds((prev) => new Set(prev).add(id));
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithSearch />

      <main
        id="main-content"
        className="flex-1"
        style={{
          background: 'linear-gradient(180deg, #EEECF0 0%, #FFFFFF 69%, #F3F3F3 100%)',
        }}
      >
        <div className="flex justify-center px-4 py-6 sm:py-8">
          <div
            className="flex flex-col lg:flex-row gap-6 lg:gap-12"
            style={{ width: '1392px', maxWidth: '100%' }}
          >
            {/* Left Sidebars */}
            <aside className="hidden md:flex flex-col gap-6 lg:min-w-[280px] lg:max-w-[320px]">
              <ErrorBoundary>
                <TableOfContentsSidebar
                  sections={sections.map((s) => ({
                    id: s.id,
                    title: s.title,
                    subHeadings: s.subHeadings,
                  }))}
                  onSectionClick={scrollToSection}
                />
              </ErrorBoundary>
              <ErrorBoundary>
                <ArticleCategorySidebar currentArticle={articleTitle} categoryId={categoryId} />
              </ErrorBoundary>
            </aside>

            {/* Article Content */}
            <ErrorBoundary>
              <article
                className="flex-1"
                style={{ '--accent-colour': accentColour } as React.CSSProperties}
              >
                <h1
                  className="text-[36px] leading-[38px] sm:text-[50px] sm:leading-[52px] lg:text-[75px] lg:leading-[75px] mb-6 sm:mb-8 lg:mb-12"
                  style={{ fontWeight: 400, color: accentColour }}
                >
                  {articleTitle}
                </h1>

                {sections.map((section) => (
                  <SectionAccordion
                    key={section.id}
                    id={section.id}
                    title={section.title}
                    content={section.content}
                    isExpanded={expandedIds.has(section.id)}
                    onToggle={() => toggleSection(section.id)}
                  />
                ))}
              </article>
            </ErrorBoundary>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

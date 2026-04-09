"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { HeaderWithSearch } from '@/components/header-with-search';
import { SectionAccordion } from '@/components/section-accordion';
import { ErrorBoundary } from '@/components/error-boundary';
import { fetchPostBySlug, fetchCategoryById, WPPost } from '@/services/wordpress';
import { decodeHtmlEntities } from '@/lib/utils';

const TableOfContentsSidebar = dynamic(
  () => import('@/components/table-of-contents-sidebar').then((mod) => mod.TableOfContentsSidebar)
);

const ArticleCategorySidebar = dynamic(
  () => import('@/components/article-category-sidebar').then((mod) => mod.ArticleCategorySidebar)
);

const Footer = dynamic(
  () => import('@/components/footer').then((mod) => mod.Footer)
);

interface SubHeading {
  id: string;
  title: string;
}

interface Section {
  id: string;
  title: string;
  content: string;
  subHeadings: SubHeading[];
}

function parseSections(html: string): Section[] {
  const sections: Section[] = [];
  const detailsRegex = /<details[^>]*>\s*<summary>(.*?)<\/summary>([\s\S]*?)<\/details>/gi;
  let match;
  let index = 0;

  while ((match = detailsRegex.exec(html)) !== null) {
    const title = decodeHtmlEntities(match[1].replace(/<[^>]*>/g, '').trim());
    let content = match[2].trim();
    const subHeadings: SubHeading[] = [];

    // Parse h3 headings and add IDs
    let subIndex = 0;
    content = content.replace(/<h3[^>]*>(.*?)<\/h3>/gi, (fullMatch, innerText) => {
      const headingId = `section-${index}-heading-${subIndex}`;
      const headingTitle = decodeHtmlEntities(innerText.replace(/<[^>]*>/g, '').trim());
      subHeadings.push({ id: headingId, title: headingTitle });
      subIndex++;
      return `<h3 id="${headingId}">${innerText}</h3>`;
    });

    sections.push({
      id: `section-${index}`,
      title,
      content,
      subHeadings,
    });
    index++;
  }

  return sections;
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;

  const [post, setPost] = useState<WPPost | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [accentColour, setAccentColour] = useState<string>('#E46159');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      try {
        const postData = await fetchPostBySlug(slug);
        if (postData) {
          setPost(postData);
          const parsed = parseSections(postData.content.rendered);
          setSections(parsed);
          if (parsed.length > 0) {
            setExpandedIds(new Set([parsed[0].id]));
          }

          if (postData.categories.length > 0) {
            const catId = postData.categories[0];
            setCategoryId(catId);
            const catData = await fetchCategoryById(catId);
            if (catData.acf?.accent_colour) {
              setAccentColour(catData.acf.accent_colour);
            }
          }
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    }

    loadPost();
  }, [slug]);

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

  const articleTitle = post
    ? decodeHtmlEntities(post.title.rendered.replace(/<[^>]*>/g, ''))
    : 'Loading...';

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <HeaderWithSearch />
        <main className="flex-1 flex items-center justify-center">
          <p style={{ fontFamily: 'inherit', fontSize: '16px', color: '#13043F' }}>
            Loading article...
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <HeaderWithSearch />
        <main className="flex-1 flex items-center justify-center">
          <p style={{ fontFamily: 'inherit', fontSize: '16px', color: '#13043F' }}>
            Article not found
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithSearch />

      <main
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
            {/* Left Sidebars Column — hidden on mobile, shown as row on tablet, column on desktop */}
            <div className="hidden md:flex flex-col gap-6 lg:min-w-[280px] lg:max-w-[320px]">
              <ErrorBoundary>
                <TableOfContentsSidebar
                  sections={sections.map((s) => ({ id: s.id, title: s.title, subHeadings: s.subHeadings }))}
                  onSectionClick={scrollToSection}
                />
              </ErrorBoundary>
              <ErrorBoundary>
                <ArticleCategorySidebar currentArticle={articleTitle} categoryId={categoryId} />
              </ErrorBoundary>
            </div>

            {/* Article Content Area */}
            <ErrorBoundary>
            <div className="flex-1" style={{ '--accent-colour': accentColour } as React.CSSProperties}>
              <h1
                className="text-[36px] leading-[38px] sm:text-[50px] sm:leading-[52px] lg:text-[75px] lg:leading-[75px] mb-6 sm:mb-8 lg:mb-12"
                style={{
                  fontWeight: 400,
                  color: accentColour,
                }}
              >
                {articleTitle}
              </h1>

              {/* Expandable Sections */}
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
            </div>
            </ErrorBoundary>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

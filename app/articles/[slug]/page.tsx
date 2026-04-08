"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import DOMPurify from 'dompurify';
import { HeaderWithSearch } from '@/components/header-with-search';
import { TableOfContentsSidebar } from '@/components/table-of-contents-sidebar';
import { ArticleCategorySidebar } from '@/components/article-category-sidebar';
import { Footer } from '@/components/footer';
import { ErrorBoundary } from '@/components/error-boundary';
import { fetchPostBySlug, fetchCategoryById, WPPost } from '@/services/wordpress';
import { decodeHtmlEntities } from '@/lib/utils';

// Sanitise HTML content from WordPress to prevent XSS
function sanitiseHtml(html: string): string {
  if (typeof window === 'undefined') return html;
  return DOMPurify.sanitize(html, {
    ADD_TAGS: ['iframe'],
    ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling', 'target', 'loading'],
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto):|[^a-z]|[a-z+.-]+(?:[^a-z+.\-:]|$))/i,
  });
}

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
        console.error('Error fetching post:', error);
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
        <div className="flex justify-center px-4 py-8">
          <div
            className="flex gap-12"
            style={{ width: '1392px', maxWidth: '100%' }}
          >
            {/* Left Sidebars Column */}
            <div className="flex flex-col gap-6" style={{ minWidth: '280px', maxWidth: '320px' }}>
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
                style={{
                  fontFamily: 'inherit',
                  fontSize: '75px',
                  fontWeight: 400,
                  lineHeight: '75px',
                  color: accentColour,
                  marginBottom: '48px',
                }}
              >
                {articleTitle}
              </h1>

              {/* Expandable Sections */}
              {sections.map((section) => {
                const isExpanded = expandedIds.has(section.id);
                return (
                  <div
                    key={section.id}
                    id={section.id}
                    style={{ borderBottom: '1px solid #13043F' }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSection(section.id)}
                      className="flex items-center justify-between w-full text-left"
                      style={{ padding: '24px 0', cursor: 'pointer' }}
                    >
                      <span
                        style={{
                          fontFamily: 'inherit',
                          fontSize: '19px',
                          fontWeight: 600,
                          color: '#24076D',
                          lineHeight: '1.4',
                        }}
                      >
                        {section.title}
                      </span>
                      <span
                        style={{
                          fontSize: '24px',
                          color: '#13043F',
                          fontWeight: 300,
                          flexShrink: 0,
                          marginLeft: '16px',
                        }}
                      >
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div
                        className="article-content"
                        style={{
                          paddingBottom: '24px',
                          fontFamily: 'inherit',
                          fontSize: '16px',
                          lineHeight: '1.7',
                          color: '#13043F',
                        }}
                        dangerouslySetInnerHTML={{ __html: sanitiseHtml(section.content) }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            </ErrorBoundary>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

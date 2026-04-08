"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface WPPost {
  id: number;
  title: { rendered: string };
  date: string;
  excerpt: { rendered: string };
  content: { rendered: string };
  slug: string;
  categories: number[];
  acf?: {
    publication_reference?: string | null;
  };
}

interface Article {
  id: number;
  title: string;
  publishedDate: string;
  extract: string;
  slug: string;
  publicationReference: string | null;
}

interface ArticleListProps {
  categoryId: number | null;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onTotalPagesChange: (total: number) => void;
}

// Decode HTML entities
function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&nbsp;/g, ' ');
}

// Strip HTML tags from text
function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

// Format date as "DD Month YYYY"
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

// Transform WP post to Article format
function transformPost(post: WPPost): Article {
  const title = decodeHtmlEntities(post.title.rendered);
  const publishedDate = formatDate(post.date);
  
  // Get extract from excerpt or first 200 chars of content
  let extract = stripHtmlTags(decodeHtmlEntities(post.excerpt.rendered));
  if (!extract || extract.length === 0) {
    const contentText = stripHtmlTags(decodeHtmlEntities(post.content.rendered));
    extract = contentText.substring(0, 200) + (contentText.length > 200 ? '...' : '');
  }
  
  return {
    id: post.id,
    title,
    publishedDate,
    extract,
    slug: post.slug,
    publicationReference: post.acf?.publication_reference || null,
  };
}

export function ArticleList({ 
  categoryId, 
  currentPage, 
  totalPages,
  onPageChange,
  onTotalPagesChange 
}: ArticleListProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const prevCategoryIdRef = useRef<number | null>(null);

  // Reset to page 1 when categoryId changes (but not on initial mount)
  useEffect(() => {
    if (prevCategoryIdRef.current !== null && prevCategoryIdRef.current !== categoryId) {
      onPageChange(1);
    }
    prevCategoryIdRef.current = categoryId;
  }, [categoryId, onPageChange]);

  // Fetch posts when categoryId or currentPage changes
  useEffect(() => {
    async function fetchPosts() {
      if (!categoryId) {
        setArticles([]);
        onTotalPagesChange(1);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(
          `https://primarycaremedicine.itroadway.com/wp-json/wp/v2/posts?categories=${categoryId}&per_page=18&page=${currentPage}`
        );
        
        const posts: WPPost[] = await response.json();
        const transformedArticles = posts.map(transformPost);
        setArticles(transformedArticles);
        
        // Simple pagination: if 18 posts returned, there may be more pages
        // If fewer than 18, this is the last page
        if (posts.length === 18) {
          // There may be more pages - set totalPages to currentPage + 1
          onTotalPagesChange(currentPage + 1);
        } else if (posts.length > 0) {
          // Fewer than 18 posts - this is the last page
          onTotalPagesChange(currentPage);
        } else if (currentPage === 1) {
          // No posts at all on page 1
          onTotalPagesChange(1);
        } else {
          // No posts on this page but we're not on page 1 - previous page was the last
          onTotalPagesChange(currentPage - 1);
        }
        
        // Expand first article by default if there are articles
        if (transformedArticles.length > 0) {
          setExpandedId(transformedArticles[0].id);
        } else {
          setExpandedId(null);
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
        setArticles([]);
        onTotalPagesChange(1);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, currentPage]);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      // Scroll to top of list
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages around current page
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, start + maxVisiblePages - 1);
      
      if (end - start < maxVisiblePages - 1) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p
          style={{
            fontFamily: 'inherit',
            fontSize: '16px',
            color: '#13043F',
          }}
        >
          Loading articles...
        </p>
      </div>
    );
  }

  // No articles state
  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p
          style={{
            fontFamily: 'inherit',
            fontSize: '16px',
            color: '#13043F',
          }}
        >
          No articles found for this category
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {articles.map((article) => (
        <div
          key={article.id}
          className="py-6"
          style={{ borderBottom: '1px solid #13043F' }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              {/* Article Title - links to article page */}
              <Link
                href={`/articles/${article.slug}`}
                style={{
                  fontFamily: 'inherit',
                  fontSize: '19px',
                  fontWeight: 600,
                  color: '#24076D',
                  lineHeight: '1.4',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  display: 'block',
                }}
                className="hover:underline"
              >
                {article.title}
              </Link>

              {/* Publication Reference */}
              {article.publicationReference && (
                <p
                  style={{
                    fontFamily: 'inherit',
                    fontSize: '14px',
                    color: '#3F8BFD',
                    marginTop: '4px',
                  }}
                >
                  {article.publicationReference}
                </p>
              )}

              {/* Expanded Content */}
              {expandedId === article.id && (
                <div className="mt-4">
                  {/* Published Date */}
                  <p
                    style={{
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      color: '#13043F',
                      marginBottom: '12px',
                    }}
                  >
                    <span style={{ fontWeight: 700 }}>Published:</span> {article.publishedDate}
                  </p>

                  {/* Extract */}
                  <p
                    style={{
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      color: '#13043F',
                      fontWeight: 700,
                      marginBottom: '4px',
                    }}
                  >
                    Extract
                  </p>
                  <p
                    style={{
                      fontFamily: 'inherit',
                      fontSize: '14px',
                      color: '#13043F',
                      lineHeight: '1.6',
                    }}
                  >
                    {article.extract}
                  </p>
                </div>
              )}
            </div>

            {/* Expand/Collapse Button - only this triggers expand */}
            <button
              type="button"
              onClick={() => toggleExpand(article.id)}
              className="shrink-0 flex items-center justify-center"
              style={{
                width: '24px',
                height: '24px',
                fontFamily: 'inherit',
                fontSize: '24px',
                color: '#13043F',
                fontWeight: 300,
                cursor: 'pointer',
              }}
            >
              {expandedId === article.id ? '−' : '+'}
            </button>
          </div>
        </div>
      ))}

      {/* Bottom Pagination Section */}
      {(
        <div 
          className="flex items-center justify-center"
          style={{ 
            marginTop: '48px',
            marginBottom: '48px',
            gap: '32px',
          }}
        >
          {/* Previous Articles Button */}
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center justify-center gap-2"
            style={{
              width: '206px',
              height: '46px',
              backgroundColor: currentPage === 1 ? '#9CA3AF' : '#24076D',
              borderRadius: '100px',
              fontFamily: 'inherit',
              fontSize: '19px',
              color: '#FFFFFF',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            <svg 
              width="10" 
              height="16" 
              viewBox="0 0 10 16" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 2L2 8L8 14" />
            </svg>
            Previous Articles
          </button>

          {/* Pagination Numbers */}
          <div className="flex items-center" style={{ gap: '24px' }}>
            {getPageNumbers().map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page)}
                style={{
                  fontFamily: 'inherit',
                  fontSize: '18px',
                  fontWeight: page === currentPage ? 600 : 400,
                  color: '#13043F',
                  cursor: 'pointer',
                }}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Next Articles Button */}
          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center justify-center gap-2"
            style={{
              width: '206px',
              height: '46px',
              backgroundColor: currentPage === totalPages ? '#9CA3AF' : '#24076D',
              borderRadius: '100px',
              fontFamily: 'inherit',
              fontSize: '19px',
              color: '#FFFFFF',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
            }}
          >
            Next Articles
            <svg 
              width="10" 
              height="16" 
              viewBox="0 0 10 16" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 2L8 8L2 14" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

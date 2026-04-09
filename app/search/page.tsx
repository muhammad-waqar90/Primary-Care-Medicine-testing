'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { HeaderWithSearch } from '@/components/header-with-search';
import { ErrorBoundary } from '@/components/error-boundary';

const Footer = dynamic(() => import('@/components/footer').then((mod) => mod.Footer));
import { searchPosts, WPPost } from '@/services/wordpress';
import { decodeHtmlEntities, stripHtmlTags, formatDate } from '@/lib/utils';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<WPPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setLoading(false);
      return;
    }

    async function loadResults() {
      setLoading(true);
      try {
        const data = await searchPosts(query);
        setResults(data);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    }

    loadResults();
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithSearch />
      <main
        id="main-content"
        className="flex-1"
        style={{ background: 'linear-gradient(180deg, #EEECF0 0%, #FFFFFF 69%, #F3F3F3 100%)' }}
      >
        <div className="flex justify-center px-4 py-12">
          <div style={{ maxWidth: '1392px', width: '100%' }}>
            <h1
              className="text-[28px] sm:text-[36px] lg:text-[40px]"
              style={{
                fontWeight: 400,
                color: '#24076D',
                marginBottom: '8px',
              }}
            >
              Search Results
            </h1>
            <p style={{ fontSize: '16px', color: '#13043F', marginBottom: '40px' }}>
              {loading
                ? 'Searching...'
                : `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`}
            </p>

            {!loading && results.length === 0 && query && (
              <p style={{ fontSize: '16px', color: '#13043F' }}>
                No articles found. Try different keywords.
              </p>
            )}

            {results.map((post) => (
              <div key={post.id} style={{ borderBottom: '1px solid #13043F', padding: '24px 0' }}>
                <Link
                  href={`/articles/${post.slug}`}
                  style={{
                    fontSize: '19px',
                    fontWeight: 600,
                    color: '#24076D',
                    textDecoration: 'none',
                    display: 'block',
                    marginBottom: '8px',
                  }}
                  className="hover:underline"
                >
                  {decodeHtmlEntities(post.title.rendered)}
                </Link>
                <p style={{ fontSize: '14px', color: '#13043F', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 700 }}>Published:</span> {formatDate(post.date)}
                </p>
                <p style={{ fontSize: '14px', color: '#13043F', lineHeight: '1.6' }}>
                  {stripHtmlTags(decodeHtmlEntities(post.excerpt.rendered)).substring(0, 200)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <ErrorBoundary>
      <Suspense
        fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}
      >
        <SearchContent />
      </Suspense>
    </ErrorBoundary>
  );
}

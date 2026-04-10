'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { HeaderWithSearch } from '@/components/header-with-search';
import { ErrorBoundary } from '@/components/error-boundary';
import { searchPosts, WPPost } from '@/services/wordpress';
import { decodeHtmlEntities, stripHtmlTags, formatDate } from '@/lib/utils';
import styles from './search.module.css';

const Footer = dynamic(() => import('@/components/footer').then((mod) => mod.Footer));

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
      } catch {
        // silently handle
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
          <div className={styles.container}>
            <h1 className={`text-[28px] sm:text-[36px] lg:text-[40px] ${styles.title}`}>
              Search Results
            </h1>
            <p className={styles.subtitle}>
              {loading
                ? 'Searching...'
                : `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`}
            </p>

            {!loading && results.length === 0 && query && (
              <p className={styles.emptyState}>No articles found. Try different keywords.</p>
            )}

            {results.map((post) => (
              <article key={post.id} className={`py-6 ${styles.resultItem}`}>
                <Link
                  href={`/articles/${post.slug}`}
                  className={`hover:underline block mb-2 ${styles.resultTitle}`}
                >
                  {decodeHtmlEntities(post.title.rendered)}
                </Link>
                <p className={styles.resultDate}>
                  <span style={{ fontWeight: 700 }}>Published:</span> {formatDate(post.date)}
                </p>
                <p className={styles.resultExcerpt}>
                  {stripHtmlTags(decodeHtmlEntities(post.excerpt.rendered)).substring(0, 200)}...
                </p>
              </article>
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

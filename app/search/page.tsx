"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { HeaderWithSearch } from '@/components/header-with-search';
import { Footer } from '@/components/footer';

interface WPPost {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  slug: string;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#039;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&nbsp;/g, ' ');
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const day = date.getDate().toString().padStart(2, '0');
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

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

    async function fetchResults() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://primarycaremedicine.itroadway.com/wp-json/wp/v2/posts?search=${encodeURIComponent(query)}&per_page=50`
        );
        const data: WPPost[] = await response.json();
        setResults(data);
      } catch (error) {
        console.error('Error searching:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchResults();
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithSearch />
      <main
        className="flex-1"
        style={{ background: 'linear-gradient(180deg, #EEECF0 0%, #FFFFFF 69%, #F3F3F3 100%)' }}
      >
        <div className="flex justify-center px-4 py-12">
          <div style={{ width: '1242px', maxWidth: '100%' }}>
            <h1
              style={{
                fontSize: '40px',
                fontWeight: 400,
                color: '#24076D',
                marginBottom: '8px',
              }}
            >
              Search Results
            </h1>
            <p style={{ fontSize: '16px', color: '#13043F', marginBottom: '40px' }}>
              {loading ? 'Searching...' : `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`}
            </p>

            {!loading && results.length === 0 && query && (
              <p style={{ fontSize: '16px', color: '#13043F' }}>
                No articles found. Try different keywords.
              </p>
            )}

            {results.map((post) => (
              <div
                key={post.id}
                style={{ borderBottom: '1px solid #13043F', padding: '24px 0' }}
              >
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
                  {stripHtml(decodeHtmlEntities(post.excerpt.rendered)).substring(0, 200)}...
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
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}

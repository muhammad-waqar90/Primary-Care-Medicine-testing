'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface WPPost {
  id: number;
  title: { rendered: string };
  slug: string;
}

interface WPCategory {
  id: number;
  name: string;
  acf?: {
    accent_colour?: string | null;
  };
}

interface ArticleCategorySidebarProps {
  currentArticle?: string;
  categoryId?: number | null;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#039;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–');
}

export function ArticleCategorySidebar({ 
  currentArticle = "",
  categoryId = null,
}: ArticleCategorySidebarProps) {
  const [articles, setArticles] = useState<{ title: string; slug: string }[]>([]);
  const [categoryTitle, setCategoryTitle] = useState('');
  const [accentColour, setAccentColour] = useState('#E46159');

  useEffect(() => {
    if (!categoryId) return;

    async function fetchData() {
      try {
        // Fetch category info
        const catRes = await fetch(
          `https://primarycaremedicine.itroadway.com/wp-json/wp/v2/categories/${categoryId}`
        );
        const catData: WPCategory = await catRes.json();
        setCategoryTitle(decodeHtmlEntities(catData.name));
        if (catData.acf?.accent_colour) {
          setAccentColour(catData.acf.accent_colour);
        }

        // Fetch posts in this category
        const postsRes = await fetch(
          `https://primarycaremedicine.itroadway.com/wp-json/wp/v2/posts?categories=${categoryId}&per_page=50`
        );
        const postsData: WPPost[] = await postsRes.json();
        setArticles(postsData.map((p) => ({
          title: decodeHtmlEntities(p.title.rendered),
          slug: p.slug,
        })));
      } catch (error) {
        console.error('Error fetching sidebar data:', error);
      }
    }

    fetchData();
  }, [categoryId]);

  return (
    <div
      style={{
        width: '329px',
        height: '772px',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h2
        style={{
          fontFamily: 'inherit',
          fontSize: '25px',
          fontWeight: 600,
          lineHeight: '28px',
          color: accentColour,
          marginBottom: '24px',
        }}
      >
        {categoryTitle}
      </h2>

      <div
        className="article-list-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          paddingLeft: '8px',
          direction: 'rtl',
        }}
      >
        <div className="flex flex-col gap-4" style={{ direction: 'ltr' }}>
          {articles.map((article) => {
            const isSelected = article.title === currentArticle;
            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="text-left block"
                style={{
                  fontFamily: 'inherit',
                  fontSize: '19px',
                  fontWeight: isSelected ? 600 : 400,
                  color: '#13043F',
                  paddingLeft: isSelected ? '12px' : '0',
                  borderLeft: isSelected ? `3px solid ${accentColour}` : 'none',
                  lineHeight: '1.4',
                  textDecoration: 'none',
                }}
              >
                {article.title}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

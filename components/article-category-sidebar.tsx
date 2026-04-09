'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchCategoryById, fetchPostsByCategory } from '@/services/wordpress';
import { decodeHtmlEntities } from '@/lib/utils';
import styles from './article-category-sidebar.module.css';

interface ArticleCategorySidebarProps {
  currentArticle?: string;
  categoryId?: number | null;
}

export function ArticleCategorySidebar({
  currentArticle = '',
  categoryId = null,
}: ArticleCategorySidebarProps) {
  const [articles, setArticles] = useState<{ title: string; slug: string }[]>([]);
  const [categoryTitle, setCategoryTitle] = useState('');
  const [accentColour, setAccentColour] = useState('#E46159');

  useEffect(() => {
    if (!categoryId) return;

    async function loadData() {
      try {
        const catData = await fetchCategoryById(categoryId!);
        setCategoryTitle(decodeHtmlEntities(catData.name));
        if (catData.acf?.accent_colour) {
          setAccentColour(catData.acf.accent_colour);
        }

        const postsData = await fetchPostsByCategory(categoryId!, 1, 50);
        setArticles(
          postsData.map((p) => ({
            title: decodeHtmlEntities(p.title.rendered),
            slug: p.slug,
          }))
        );
      } catch {
        // Silently handle errors
      }
    }

    loadData();
  }, [categoryId]);

  return (
    <nav className={styles.container} aria-label="Category articles">
      <h2 className={styles.heading} style={{ color: accentColour }}>
        {categoryTitle}
      </h2>

      <div
        className="article-list-scroll"
        style={{ flex: 1, overflowY: 'auto', paddingLeft: '8px', direction: 'rtl' }}
      >
        <div className="flex flex-col gap-4" style={{ direction: 'ltr' }}>
          {articles.map((article) => {
            const isSelected = article.title === currentArticle;
            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className={`text-left block ${styles.articleLink} ${isSelected ? styles.articleLinkActive : styles.articleLinkInactive}`}
                style={{
                  borderLeft: isSelected ? `3px solid ${accentColour}` : 'none',
                }}
              >
                {article.title}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

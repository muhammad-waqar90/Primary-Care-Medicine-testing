"use client";

import { useState, useEffect, useRef } from 'react';
import { fetchPostsByCategory } from '@/services/wordpress';
import { WPPost } from '@/services/wordpress';
import { decodeHtmlEntities, stripHtmlTags, formatDate } from '@/lib/utils';
import { ARTICLES_PER_PAGE } from '@/constants';
import { ArticleItem } from '@/components/article-item';
import { Pagination } from '@/components/pagination';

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

function transformPost(post: WPPost): Article {
  const title = decodeHtmlEntities(post.title.rendered);
  const publishedDate = formatDate(post.date);

  let extract = stripHtmlTags(decodeHtmlEntities(post.excerpt.rendered));
  if (!extract || extract.length === 0) {
    const contentText = stripHtmlTags(
      decodeHtmlEntities(post.content.rendered)
    );
    extract =
      contentText.substring(0, 200) +
      (contentText.length > 200 ? '...' : '');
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
  onTotalPagesChange,
}: ArticleListProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const prevCategoryIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (
      prevCategoryIdRef.current !== null &&
      prevCategoryIdRef.current !== categoryId
    ) {
      onPageChange(1);
    }
    prevCategoryIdRef.current = categoryId;
  }, [categoryId, onPageChange]);

  useEffect(() => {
    async function loadPosts() {
      if (!categoryId) {
        setArticles([]);
        onTotalPagesChange(1);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const posts = await fetchPostsByCategory(
          categoryId,
          currentPage,
          ARTICLES_PER_PAGE
        );
        const transformedArticles = posts.map(transformPost);
        setArticles(transformedArticles);

        if (posts.length === ARTICLES_PER_PAGE) {
          onTotalPagesChange(currentPage + 1);
        } else if (posts.length > 0) {
          onTotalPagesChange(currentPage);
        } else if (currentPage === 1) {
          onTotalPagesChange(1);
        } else {
          onTotalPagesChange(currentPage - 1);
        }

        if (transformedArticles.length > 0) {
          setExpandedId(transformedArticles[0].id);
        } else {
          setExpandedId(null);
        }
      } catch {
        setArticles([]);
        onTotalPagesChange(1);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, currentPage]);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p style={{ fontSize: '16px', color: '#13043F' }}>
          Loading articles...
        </p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p style={{ fontSize: '16px', color: '#13043F' }}>
          No articles found for this category
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {articles.map((article) => (
        <ArticleItem
          key={article.id}
          title={article.title}
          slug={article.slug}
          publishedDate={article.publishedDate}
          extract={article.extract}
          publicationReference={article.publicationReference}
          isExpanded={expandedId === article.id}
          onToggle={() => toggleExpand(article.id)}
        />
      ))}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}

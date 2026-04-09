import Link from 'next/link';
import styles from './article-item.module.css';

interface ArticleItemProps {
  title: string;
  slug: string;
  publishedDate: string;
  extract: string;
  publicationReference: string | null;
  isExpanded: boolean;
  onToggle: () => void;
}

export function ArticleItem({
  title,
  slug,
  publishedDate,
  extract,
  publicationReference,
  isExpanded,
  onToggle,
}: ArticleItemProps) {
  return (
    <article className={`py-6 ${styles.article}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Link href={`/articles/${slug}`} className={`hover:underline ${styles.title}`}>
            {title}
          </Link>

          {publicationReference && <p className={styles.publication}>{publicationReference}</p>}

          {isExpanded && (
            <div className="mt-4">
              <p className={styles.meta}>
                <span style={{ fontWeight: 700 }}>Published:</span> {publishedDate}
              </p>
              <p className={styles.extractLabel}>Extract</p>
              <p className={styles.extractText}>{extract}</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? `Collapse ${title}` : `Expand ${title}`}
          className={`shrink-0 flex items-center justify-center ${styles.toggleButton}`}
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>
    </article>
  );
}

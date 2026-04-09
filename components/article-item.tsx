import Link from 'next/link';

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
    <article className="py-6" style={{ borderBottom: '1px solid #13043F' }}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Link
            href={`/articles/${slug}`}
            style={{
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
            {title}
          </Link>

          {publicationReference && (
            <p
              style={{
                fontSize: '14px',
                color: '#3F8BFD',
                marginTop: '4px',
              }}
            >
              {publicationReference}
            </p>
          )}

          {isExpanded && (
            <div className="mt-4">
              <p
                style={{
                  fontSize: '14px',
                  color: '#13043F',
                  marginBottom: '12px',
                }}
              >
                <span style={{ fontWeight: 700 }}>Published:</span> {publishedDate}
              </p>

              <p
                style={{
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
                  fontSize: '14px',
                  color: '#13043F',
                  lineHeight: '1.6',
                }}
              >
                {extract}
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={isExpanded ? `Collapse ${title}` : `Expand ${title}`}
          className="shrink-0 flex items-center justify-center"
          style={{
            width: '24px',
            height: '24px',
            fontSize: '24px',
            color: '#13043F',
            fontWeight: 300,
            cursor: 'pointer',
          }}
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>
    </article>
  );
}

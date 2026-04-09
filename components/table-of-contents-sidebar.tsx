'use client';

import styles from './table-of-contents-sidebar.module.css';

interface SubHeading {
  id: string;
  title: string;
}

interface TocSection {
  id: string;
  title: string;
  subHeadings?: SubHeading[];
}

interface TableOfContentsSidebarProps {
  sections?: TocSection[];
  onSectionClick?: (id: string) => void;
}

export function TableOfContentsSidebar({
  sections = [],
  onSectionClick,
}: TableOfContentsSidebarProps) {
  return (
    <nav className={styles.container} aria-label="Table of contents">
      <h2 className={styles.heading}>Table of Contents</h2>

      {sections.length === 0 ? (
        <p className={styles.empty}>No sections available</p>
      ) : (
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {sections.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                onClick={() => onSectionClick?.(section.id)}
                className={styles.sectionButton}
              >
                {section.title}
              </button>
              {section.subHeadings && section.subHeadings.length > 0 && (
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '8px 0 0 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {section.subHeadings.map((sub) => (
                    <li key={sub.id}>
                      <button
                        type="button"
                        onClick={() => onSectionClick?.(sub.id)}
                        className={styles.subButton}
                      >
                        {sub.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

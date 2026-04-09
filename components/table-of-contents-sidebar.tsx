'use client';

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
    <div
      style={{
        backgroundColor: '#24076D',
        borderRadius: '20px',
        padding: '32px 28px',
        width: '100%',
      }}
    >
      <h2
        style={{
          fontFamily: 'inherit',
          fontSize: '24px',
          fontWeight: 600,
          color: '#FFFFFF',
          marginBottom: '24px',
        }}
      >
        Table of Contents
      </h2>

      {sections.length === 0 ? (
        <p style={{ fontFamily: 'inherit', fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
          No sections available
        </p>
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
                style={{
                  fontFamily: 'inherit',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  lineHeight: '1.4',
                }}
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
                        style={{
                          fontFamily: 'inherit',
                          fontSize: '13px',
                          fontWeight: 400,
                          color: 'rgba(255,255,255,0.75)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          lineHeight: '1.4',
                        }}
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
    </div>
  );
}

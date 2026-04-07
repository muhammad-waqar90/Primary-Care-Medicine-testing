'use client';

import Image from 'next/image';

interface TOCItem {
  id: string;
  title: string;
  subItems?: { id: string; title: string }[];
}

interface TableOfContentsSidebarProps {
  items?: TOCItem[];
}

const mockTOCItems: TOCItem[] = [
  {
    id: 'point-1',
    title: 'Point 1 Heading Goes Here',
    subItems: [
      { id: 'point-1-a', title: 'Point 1 Subheading A Goes Here' },
      { id: 'point-1-b', title: 'Point 1 Subheading B Goes Here' },
    ],
  },
  {
    id: 'point-2',
    title: 'Point 2 Heading Goes Here',
    subItems: [
      { id: 'point-2-a', title: 'Point 2 Subheading A Goes Here' },
      { id: 'point-2-b', title: 'Point 2 Subheading B Goes Here' },
    ],
  },
  {
    id: 'point-3',
    title: 'Point 3 Heading Goes Here',
    subItems: [
      { id: 'point-3-a', title: 'Point 3 Subheading A Goes Here' },
      { id: 'point-3-b', title: 'Point 3 Subheading B Goes Here' },
      { id: 'point-3-c', title: 'Point 3 Subheading C Goes Here' },
      { id: 'point-3-d', title: 'Point 3 Subheading D Goes Here' },
    ],
  },
  {
    id: 'point-4',
    title: 'Point 4 Heading Goes Here',
    subItems: [
      { id: 'point-4-a', title: 'Point 2 Subheading A Goes Here' },
      { id: 'point-4-b', title: 'Point 2 Subheading B Goes Here' },
    ],
  },
  {
    id: 'point-5',
    title: 'Point 5 Heading Goes Here',
    subItems: [
      { id: 'point-5-a', title: 'Point 5 Subheading A Goes Here' },
      { id: 'point-5-b', title: 'Point 5 Subheading B Goes Here' },
      { id: 'point-5-c', title: 'Point 5 Subheading C Goes Here' },
      { id: 'point-5-d', title: 'Point 5 Subheading D Goes Here' },
    ],
  },
];

export function TableOfContentsSidebar({ items = mockTOCItems }: TableOfContentsSidebarProps) {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="sticky top-6"
      style={{
        width: '329px',
        height: '772px',
        backgroundColor: '#24076D',
        borderRadius: '20px',
        padding: '32px 24px',
        overflowY: 'auto',
      }}
    >
      {/* Table of Contents Heading */}
      <h2
        style={{
          fontFamily: 'var(--font-sans), Inter, sans-serif',
          fontSize: '25px',
          fontWeight: 600,
          lineHeight: '28px',
          color: '#FFFFFF',
          marginBottom: '24px',
        }}
      >
        Table of Contents
      </h2>

      {/* TOC Items */}
      <nav className="flex flex-col" style={{ gap: '20px' }}>
        {items.map((item, index) => (
          <div key={item.id}>
            {/* Main Heading */}
            <button
              type="button"
              onClick={() => handleClick(item.id)}
              className="flex items-start gap-2 text-left w-full"
              style={{
                fontFamily: 'var(--font-sans), Inter, sans-serif',
                fontSize: '19px',
                fontWeight: 600,
                color: '#FFFFFF',
                lineHeight: '1.4',
              }}
            >
              {index === 0 && (
                <span style={{ color: '#FFFFFF' }}>&gt;</span>
              )}
              <span>{item.title}</span>
            </button>

            {/* Subheadings */}
            {item.subItems && item.subItems.length > 0 && (
              <div 
                className="flex flex-col mt-2"
                style={{ 
                  paddingLeft: '16px',
                  gap: '8px',
                }}
              >
                {item.subItems.map((subItem) => (
                  <button
                    key={subItem.id}
                    type="button"
                    onClick={() => handleClick(subItem.id)}
                    className="text-left"
                    style={{
                      fontFamily: 'var(--font-sans), Inter, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      color: '#FFFFFF',
                      lineHeight: '1.4',
                    }}
                  >
                    {subItem.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}

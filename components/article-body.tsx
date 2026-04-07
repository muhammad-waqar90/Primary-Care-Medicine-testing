'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ArticleSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function ArticleSection({ title, isExpanded, onToggle, children }: ArticleSectionProps) {
  return (
    <div>
      {/* Heading Row - Clickable */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between"
        style={{
          height: '52px',
          cursor: 'pointer',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-sans), Inter, sans-serif',
            fontSize: '30px',
            fontWeight: 400,
            color: '#13043F',
          }}
        >
          {title}
        </h2>
        {/* +/- Toggle Icon */}
        <div
          style={{
            width: '18px',
            height: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.2s ease',
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            style={{
              transition: 'transform 0.2s ease',
            }}
          >
            {isExpanded ? (
              // Minus icon
              <line x1="3" y1="9" x2="15" y2="9" stroke="#24076D" strokeWidth="2" strokeLinecap="round" />
            ) : (
              // Plus icon
              <>
                <line x1="3" y1="9" x2="15" y2="9" stroke="#24076D" strokeWidth="2" strokeLinecap="round" />
                <line x1="9" y1="3" x2="9" y2="15" stroke="#24076D" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </div>
      </button>
      
      {/* Separator Line */}
      <div
        style={{
          height: '1px',
          backgroundColor: '#13043F',
          marginTop: '8px',
          marginBottom: isExpanded ? '24px' : '24px',
        }}
      />
      
      {/* Collapsible Content */}
      <div
        style={{
          overflow: 'hidden',
          maxHeight: isExpanded ? '2000px' : '0',
          opacity: isExpanded ? 1 : 0,
          transition: 'max-height 0.3s ease, opacity 0.2s ease',
          marginBottom: isExpanded ? '32px' : '0',
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function ArticleBody() {
  // First section expanded by default, others collapsed
  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const toggleSection = (index: number) => {
    setExpandedSections(prev => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const loremText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi. Lorem ipsum dolor sit amet, cons ectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.";

  const tableHeaders = ['Header 1', 'Header 2', 'Header 3', 'Header 4'];
  const tableRows = [
    ['Table Body Copy', 'Table Body Copy', 'Table Body Copy', 'Table Body Copy'],
    ['Table Body Copy', 'Table Body Copy', 'Table Body Copy', 'Table Body Copy'],
    ['Table Body Copy', 'Table Body Copy', 'Table Body Copy', 'Table Body Copy'],
  ];

  return (
    <div className="flex flex-col">
      {/* Section 1: Heading + Body Text */}
      <ArticleSection
        title="Consectetuer adipiscing elit"
        isExpanded={expandedSections[0]}
        onToggle={() => toggleSection(0)}
      >
        <p
          style={{
            fontFamily: 'var(--font-sans), Inter, sans-serif',
            fontSize: '19px',
            fontWeight: 400,
            color: '#13043F',
            lineHeight: '1.6',
          }}
        >
          {loremText}
        </p>
      </ArticleSection>

      {/* Section 2: Heading + First Image */}
      <ArticleSection
        title="Consectetuer adipiscing elit"
        isExpanded={expandedSections[1]}
        onToggle={() => toggleSection(1)}
      >
        <div style={{ borderRadius: '20px', overflow: 'hidden' }}>
          <Image
            src="/images/article-image-1.png"
            alt="Virus molecule illustration"
            width={800}
            height={400}
            className="w-full h-auto"
            style={{ display: 'block' }}
          />
        </div>
      </ArticleSection>

      {/* Section 3: Heading + Second Image */}
      <ArticleSection
        title="Consectetuer adipiscing elit"
        isExpanded={expandedSections[2]}
        onToggle={() => toggleSection(2)}
      >
        <div style={{ borderRadius: '20px', overflow: 'hidden' }}>
          <Image
            src="/images/article-image-2.png"
            alt="Cancer cell illustration"
            width={800}
            height={400}
            className="w-full h-auto"
            style={{ display: 'block' }}
          />
        </div>
      </ArticleSection>

      {/* Section 4: Heading + Body Text */}
      <ArticleSection
        title="Consectetuer adipiscing elit"
        isExpanded={expandedSections[3]}
        onToggle={() => toggleSection(3)}
      >
        <p
          style={{
            fontFamily: 'var(--font-sans), Inter, sans-serif',
            fontSize: '19px',
            fontWeight: 400,
            color: '#13043F',
            lineHeight: '1.6',
          }}
        >
          {loremText}
        </p>
      </ArticleSection>

      {/* Section 5: Heading + Data Table */}
      <ArticleSection
        title="Consectetuer adipiscing elit"
        isExpanded={expandedSections[4]}
        onToggle={() => toggleSection(4)}
      >
        <table 
          style={{ 
            width: '100%', 
            borderCollapse: 'separate',
            borderSpacing: '10px',
          }}
        >
          <thead>
            <tr>
              {tableHeaders.map((header, index) => (
                <th
                  key={index}
                  style={{
                    fontFamily: 'var(--font-sans), Inter, sans-serif',
                    fontSize: '19px',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    padding: '12px 16px',
                    textAlign: 'center',
                    backgroundColor: '#E46159',
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    style={{
                      fontFamily: 'var(--font-sans), Inter, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      color: '#13043F',
                      padding: '12px 16px',
                      textAlign: 'center',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ArticleSection>

      {/* Bottom Pagination */}
      <div 
        className="flex items-center justify-center"
        style={{ 
          marginTop: '48px',
          marginBottom: '48px',
          gap: '32px',
        }}
      >
        {/* Previous Articles Button */}
        <button
          type="button"
          className="flex items-center justify-center gap-2"
          style={{
            width: '206px',
            height: '46px',
            backgroundColor: '#24076D',
            borderRadius: '100px',
            fontFamily: 'var(--font-sans), Inter, sans-serif',
            fontSize: '19px',
            color: '#FFFFFF',
          }}
        >
          <svg 
            width="10" 
            height="16" 
            viewBox="0 0 10 16" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 2L2 8L8 14" />
          </svg>
          Previous Articles
        </button>

        {/* Next Articles Button */}
        <button
          type="button"
          className="flex items-center justify-center gap-2"
          style={{
            width: '206px',
            height: '46px',
            backgroundColor: '#24076D',
            borderRadius: '100px',
            fontFamily: 'var(--font-sans), Inter, sans-serif',
            fontSize: '19px',
            color: '#FFFFFF',
          }}
        >
          Next Articles
          <svg 
            width="10" 
            height="16" 
            viewBox="0 0 10 16" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 2L8 8L2 14" />
          </svg>
        </button>
      </div>
    </div>
  );
}

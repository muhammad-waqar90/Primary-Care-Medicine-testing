'use client';

import { useState } from 'react';

interface ArticleCategorySidebarProps {
  categoryTitle?: string;
  currentArticle?: string;
}

const mockArticles = [
  "Emergency Department as a Diagnostic Pathway",
  "Oncologic Emergencies: Management & Care",
  "Patients' experiences of cancer diagnosis as a result of an emergency presentation: a qualitative study",
  "Article 4 Lorem ipsum dolor sit amet",
  "Article 5 Lorem ipsum dolor sit amet",
  "Article 6 Lorem ipsum dolor sit amet",
  "Article 7 Lorem ipsum dolor sit amet",
  "Article 8 Lorem ipsum dolor sit amet",
  "Article 9 Lorem ipsum dolor sit amet",
];

export function ArticleCategorySidebar({ 
  categoryTitle = "Clinical Emergencies & Suspected Cancer",
  currentArticle = "Oncologic Emergencies: Management & Care"
}: ArticleCategorySidebarProps) {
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
      {/* Category Heading */}
      <h2
        style={{
          fontFamily: 'var(--font-sans), Inter, sans-serif',
          fontSize: '25px',
          fontWeight: 600,
          lineHeight: '28px',
          color: '#E46159',
          marginBottom: '24px',
        }}
      >
        {categoryTitle}
      </h2>

      {/* Scrollable Article List */}
      <div
        className="article-list-scroll"
        style={{
          flex: 1,
          overflowY: 'auto',
          paddingLeft: '8px',
          direction: 'rtl',
        }}
      >
        <style jsx>{`
          .article-list-scroll::-webkit-scrollbar {
            width: 24px;
          }
          .article-list-scroll::-webkit-scrollbar-track {
            background: #E5E5E5;
            border-radius: 12px;
          }
          .article-list-scroll::-webkit-scrollbar-thumb {
            background: #24076D;
            border-radius: 8px;
            border: 4px solid #E5E5E5;
            min-height: 108px;
          }
        `}</style>
        
        <div className="flex flex-col gap-4" style={{ direction: 'ltr' }}>
          {mockArticles.map((article, index) => {
            const isSelected = article === currentArticle;
            return (
              <button
                key={index}
                type="button"
                className="text-left"
                style={{
                  fontFamily: 'var(--font-sans), Inter, sans-serif',
                  fontSize: '19px',
                  fontWeight: isSelected ? 600 : 400,
                  color: '#13043F',
                  paddingLeft: isSelected ? '12px' : '0',
                  borderLeft: isSelected ? '3px solid #24076D' : 'none',
                  lineHeight: '1.4',
                }}
              >
                {article}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

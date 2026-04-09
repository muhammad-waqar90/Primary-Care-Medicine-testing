'use client';

import { useState } from 'react';
import Image from 'next/image';

interface SortBarProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onSortChange?: (sort: string) => void;
}

export function SortBar({
  currentPage = 1,
  totalPages = 5,
  onPageChange,
  onSortChange,
}: SortBarProps) {
  const [sortBy, setSortBy] = useState('Relevance');
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = ['Relevance', 'Latest Articles', 'On Demand', 'Authors', 'Titles'];

  const handleSortChange = (option: string) => {
    setSortBy(option);
    setIsOpen(false);
    onSortChange?.(option);
  };

  const handlePageChange = (page: number) => {
    onPageChange?.(page);
  };

  return (
    <div
      className="flex items-center justify-between mx-auto"
      style={{
        maxWidth: '1242px',
        width: '100%',
        minHeight: '68px',
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        paddingLeft: '16px',
        paddingRight: '16px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      }}
    >
      {/* Left side - Sort By */}
      <div className="flex items-center gap-4">
        <span
          style={{
            fontFamily: 'inherit',
            fontSize: '18px',
            fontWeight: 600,
            color: '#13043F',
          }}
        >
          Sort By
        </span>

        {/* Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setIsOpen(false);
              if (e.key === 'ArrowDown' && !isOpen) setIsOpen(true);
            }}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            className="flex items-center justify-between bg-white"
            style={{
              width: '181px',
              height: '44px',
              borderRadius: '100px',
              border: '1px solid #E5E5E5',
              paddingLeft: '16px',
              paddingRight: '16px',
              fontSize: '18px',
              color: '#3B3B47',
            }}
          >
            <span>{sortBy}</span>
            <Image
              src="/images/icon-dropdown-arrow.png"
              alt=""
              width={12}
              height={8}
              className="w-auto h-auto"
            />
          </button>

          {isOpen && (
            <div
              role="listbox"
              aria-label="Sort options"
              className="absolute top-full left-0 mt-1 bg-white shadow-lg z-10"
              style={{
                width: '181px',
                borderRadius: '8px',
                border: '1px solid #E5E5E5',
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setIsOpen(false);
              }}
            >
              {sortOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={option === sortBy}
                  onClick={() => handleSortChange(option)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                  style={{
                    fontSize: '18px',
                    color: '#3B3B47',
                    fontWeight: option === sortBy ? 600 : 400,
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right side - Pagination - only show if more than 1 page */}
      {
        <div className="hidden sm:flex items-center" style={{ gap: '24px' }}>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            // Show pages around current page
            let start = Math.max(1, currentPage - 2);
            let end = Math.min(totalPages, start + 4);
            if (end - start < 4) {
              start = Math.max(1, end - 4);
            }
            return start + i;
          })
            .filter((page) => page <= totalPages)
            .map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                style={{
                  fontFamily: 'inherit',
                  fontSize: '18px',
                  fontWeight: page === currentPage ? 600 : 400,
                  color: '#13043F',
                  cursor: 'pointer',
                }}
              >
                {page}
              </button>
            ))}
          {currentPage < totalPages && (
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              style={{
                fontFamily: 'inherit',
                fontSize: '18px',
                fontWeight: 400,
                color: '#13043F',
                cursor: 'pointer',
              }}
            >
              Next
            </button>
          )}
        </div>
      }
    </div>
  );
}

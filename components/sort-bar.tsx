'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './sort-bar.module.css';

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
    <div className={`flex items-center justify-between mx-auto ${styles.container}`}>
      <div className="flex items-center gap-4">
        <span className={styles.sortLabel}>Sort By</span>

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
            className={`flex items-center justify-between bg-white ${styles.dropdownButton}`}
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
              className={`absolute top-full left-0 mt-1 bg-white shadow-lg z-10 ${styles.dropdownMenu}`}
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
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${styles.dropdownOption}`}
                  style={{ fontWeight: option === sortBy ? 600 : 400 }}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {
        <div className="hidden sm:flex items-center" style={{ gap: '24px' }}>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            let start = Math.max(1, currentPage - 2);
            const end = Math.min(totalPages, start + 4);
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
                className={styles.pageNumber}
                style={{ fontWeight: page === currentPage ? 600 : 400 }}
              >
                {page}
              </button>
            ))}
          {currentPage < totalPages && (
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              className={styles.nextLink}
            >
              Next
            </button>
          )}
        </div>
      }
    </div>
  );
}

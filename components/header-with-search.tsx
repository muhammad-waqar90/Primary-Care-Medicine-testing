'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './header-with-search.module.css';

export function HeaderWithSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div
        className={`mx-auto px-4 sm:px-6 py-4 flex items-center justify-between ${styles.headerInner}`}
      >
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo-header.svg"
            alt="PrimaryCare Medicine"
            width={180}
            height={60}
            className="h-10 sm:h-14 w-auto"
            priority
          />
        </Link>

        <form
          onSubmit={handleSearch}
          className={`hidden md:flex items-center ${styles.searchForm}`}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What are you looking for?"
            aria-label="Search articles"
            className={`outline-none bg-transparent flex-1 ${styles.searchInput}`}
          />
          <button
            type="submit"
            className={`flex items-center justify-center gap-2 text-white shrink-0 ${styles.searchButton}`}
          >
            Search
            <Image
              src="/images/icon-search.png"
              alt="Search"
              width={14}
              height={15}
              className="w-[14px] h-[15px]"
            />
          </button>
        </form>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/about" className={`hover:opacity-80 transition-opacity ${styles.aboutLink}`}>
            About Us
          </Link>
          <Link
            href="/contents"
            className={`text-white flex items-center justify-center ${styles.contentsButton}`}
          >
            Contents
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden flex flex-col justify-center gap-1.5"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          style={{ width: '32px', height: '32px' }}
        >
          <span
            className={`block w-6 h-0.5 transition-transform ${styles.hamburgerLine}`}
            style={{ transform: isMobileMenuOpen ? 'rotate(45deg) translateY(4px)' : 'none' }}
          />
          <span
            className={`block w-6 h-0.5 transition-opacity ${styles.hamburgerLine}`}
            style={{ opacity: isMobileMenuOpen ? 0 : 1 }}
          />
          <span
            className={`block w-6 h-0.5 transition-transform ${styles.hamburgerLine}`}
            style={{ transform: isMobileMenuOpen ? 'rotate(-45deg) translateY(-4px)' : 'none' }}
          />
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6">
          <form
            onSubmit={handleSearch}
            className={`flex items-center mb-4 ${styles.mobileSearchForm}`}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you looking for?"
              aria-label="Search articles"
              className={`outline-none bg-transparent flex-1 ${styles.mobileSearchInput}`}
            />
            <button
              type="submit"
              className={`flex items-center justify-center gap-2 text-white shrink-0 ${styles.mobileSearchButton}`}
            >
              Search
            </button>
          </form>
          <nav className="flex flex-col gap-4">
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={styles.mobileAboutLink}
            >
              About Us
            </Link>
            <Link
              href="/contents"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-white flex items-center justify-center ${styles.mobileContentsButton}`}
            >
              Contents
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

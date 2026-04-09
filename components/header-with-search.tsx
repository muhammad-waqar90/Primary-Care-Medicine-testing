'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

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
        className="mx-auto px-4 sm:px-6 py-4 flex items-center justify-between"
        style={{ maxWidth: '1392px' }}
      >
        {/* Logo */}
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

        {/* Desktop Search Bar */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex items-center"
          style={{
            width: '364px',
            height: '44px',
            borderRadius: '100px',
            border: '1px solid #E5E5E5',
          }}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What are you looking for?"
            aria-label="Search articles"
            className="outline-none bg-transparent flex-1"
            style={{
              height: '44px',
              paddingLeft: '20px',
              paddingRight: '10px',
              fontSize: '16px',
              color: '#3B3B47',
            }}
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 text-white shrink-0"
            style={{
              width: '123px',
              height: '44px',
              backgroundColor: '#6914FF',
              borderRadius: '100px',
              fontSize: '19px',
              fontWeight: 600,
            }}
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

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/about"
            className="hover:opacity-80 transition-opacity"
            style={{ fontSize: '19px', color: '#3C0EC9', fontWeight: 600 }}
          >
            About Us
          </Link>
          <Link
            href="/contents"
            className="text-white flex items-center justify-center"
            style={{
              backgroundColor: '#6914FF',
              fontSize: '19px',
              fontWeight: 600,
              width: '121px',
              height: '44px',
              borderRadius: '200px',
              boxShadow: '0 4px 12px rgba(105, 20, 255, 0.3)',
            }}
          >
            Contents
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden flex flex-col justify-center gap-1.5"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          style={{ width: '32px', height: '32px' }}
        >
          <span
            className="block w-6 h-0.5 transition-transform"
            style={{
              backgroundColor: '#24076D',
              transform: isMobileMenuOpen
                ? 'rotate(45deg) translateY(4px)'
                : 'none',
            }}
          />
          <span
            className="block w-6 h-0.5 transition-opacity"
            style={{
              backgroundColor: '#24076D',
              opacity: isMobileMenuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-0.5 transition-transform"
            style={{
              backgroundColor: '#24076D',
              transform: isMobileMenuOpen
                ? 'rotate(-45deg) translateY(-4px)'
                : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6">
          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center mb-4"
            style={{
              height: '44px',
              borderRadius: '100px',
              border: '1px solid #E5E5E5',
            }}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you looking for?"
              aria-label="Search articles"
              className="outline-none bg-transparent flex-1"
              style={{
                height: '44px',
                paddingLeft: '20px',
                fontSize: '16px',
                color: '#3B3B47',
              }}
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 text-white shrink-0"
              style={{
                width: '100px',
                height: '44px',
                backgroundColor: '#6914FF',
                borderRadius: '100px',
                fontSize: '16px',
                fontWeight: 600,
              }}
            >
              Search
            </button>
          </form>

          <nav className="flex flex-col gap-4">
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ fontSize: '18px', color: '#3C0EC9', fontWeight: 600 }}
            >
              About Us
            </Link>
            <Link
              href="/contents"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white flex items-center justify-center"
              style={{
                backgroundColor: '#6914FF',
                fontSize: '18px',
                fontWeight: 600,
                width: '100%',
                height: '44px',
                borderRadius: '200px',
              }}
            >
              Contents
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

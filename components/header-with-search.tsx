'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function HeaderWithSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div 
        className="mx-auto px-6 py-4 flex items-center justify-between"
        style={{ maxWidth: '1392px' }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo-header.svg"
            alt="PrimaryCare Medicine"
            width={180}
            height={60}
            className="h-14 w-auto"
            priority
          />
        </Link>

        {/* Search Bar */}
        <form 
          onSubmit={handleSearch}
          className="hidden md:flex items-center"
          style={{
            width: '364px',
            height: '44px',
            borderRadius: '100px',
            border: '1px solid #E5E5E5',
            backgroundColor: '#FFFFFF',
            position: 'relative',
          }}
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What are you looking for?"
            className="outline-none bg-transparent"
            style={{
              width: '241px',
              height: '44px',
              paddingLeft: '20px',
              paddingRight: '10px',
              fontFamily: 'inherit',
              fontSize: '18px',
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
              fontFamily: 'inherit',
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

        {/* Navigation */}
        <nav className="flex items-center gap-6">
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
      </div>
    </header>
  );
}

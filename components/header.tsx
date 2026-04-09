'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function Header() {
  const [dateStr, setDateStr] = useState<string>('');
  const [timeStr, setTimeStr] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const getDaySuffix = (day: number): string => {
      if (day >= 11 && day <= 13) return 'th';
      switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    };

    const updateDateTime = () => {
      const now = new Date();
      const weekday = now.toLocaleDateString('en-US', { weekday: 'short' });
      const month = now.toLocaleDateString('en-US', { month: 'short' });
      const day = now.getDate();
      const daySuffix = getDaySuffix(day);
      const time = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).toLowerCase();
      setDateStr(`${weekday}, ${month} ${day}${daySuffix}`);
      setTimeStr(time);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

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

        {/* Date and Time — hidden on mobile/tablet */}
        <div
          className="hidden lg:flex items-center gap-1"
          style={{ fontSize: '19px', color: '#3C0EC9' }}
        >
          <span style={{ fontWeight: 400 }}>{dateStr}</span>
          <span style={{ fontWeight: 600 }}>|</span>
          <span style={{ fontWeight: 600 }}>{timeStr}</span>
        </div>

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

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden bg-white border-t border-gray-100 px-4 py-6"
        >
          <nav className="flex flex-col gap-4">
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:opacity-80 transition-opacity"
              style={{
                fontSize: '18px',
                color: '#3C0EC9',
                fontWeight: 600,
              }}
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
            <div
              className="text-center pt-2"
              style={{ fontSize: '16px', color: '#3C0EC9' }}
            >
              {dateStr} | {timeStr}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

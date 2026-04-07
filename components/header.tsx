'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function Header() {
  const [dateStr, setDateStr] = useState<string>('');
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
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

    const getDaySuffix = (day: number): string => {
      if (day >= 11 && day <= 13) return 'th';
      switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="mx-auto px-6 py-4 flex items-center justify-between" style={{ maxWidth: '1392px' }}>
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

        {/* Date and Time */}
        <div className="hidden md:flex items-center gap-1" style={{ fontSize: '19px', color: '#3C0EC9' }}>
          <span style={{ fontWeight: 400 }}>{dateStr}</span>
          <span style={{ fontWeight: 600 }}>|</span>
          <span style={{ fontWeight: 600 }}>{timeStr}</span>
        </div>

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

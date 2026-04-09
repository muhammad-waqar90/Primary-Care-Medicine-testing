'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const router = useRouter();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="flex justify-center px-4 md:px-6">
      <div 
        className="relative overflow-hidden w-full"
        style={{
          maxWidth: '1392px',
          borderRadius: '20px',
        }}
      >
        {/* Background image */}
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Banner-ZhK2kPEv1b5QDmqxieqnpXP8KuMipa.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'right center' }}
        />
        
        {/* Content overlay */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-16 py-10 sm:py-12 md:py-16 lg:py-20">
          <div className="w-full md:w-2/3 lg:w-1/2">
            <h1 
              className="font-normal tracking-tight mb-6 sm:mb-8"
              style={{ color: '#24076D' }}
            >
              <span className="block text-[36px] leading-[38px] sm:text-[50px] sm:leading-[52px] md:text-[60px] md:leading-[62px] lg:text-[75px] lg:leading-[70px]">
                Trusted learning.
              </span>
              <span className="block text-[36px] leading-[38px] sm:text-[50px] sm:leading-[52px] md:text-[60px] md:leading-[62px] lg:text-[75px] lg:leading-[70px]">
                Better primary care.
              </span>
            </h1>

            {/* Search bar */}
            <div 
              className="flex mb-6 sm:mb-8 bg-white shadow-lg"
              style={{ 
                maxWidth: '692px',
                width: '100%',
                height: '56px',
                borderRadius: '140px',
              }}
            >
              <input
                type="text"
                placeholder="Search Our Chapters"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-0 pl-6 sm:pl-8 pr-2 focus:outline-none placeholder:text-[#8D8D9E] text-[16px] sm:text-[20px]"
                style={{ color: '#13043F', borderRadius: '140px 0 0 140px' }}
                aria-label="Search chapters"
              />
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition-opacity shrink-0"
                style={{
                  width: '120px',
                  height: '56px',
                  backgroundColor: '#6914FF',
                  color: '#FFFFFF',
                  fontSize: '18px',
                  borderRadius: '141px',
                }}
              >
                Search
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <p 
              className="leading-relaxed font-normal text-[16px] sm:text-[19px]"
              style={{ color: '#13043F', maxWidth: '500px' }}
            >
              Trusted knowledge for the Primary Care Workforce, providing training,
              guidance and support for confident decision-making across every part
              of your practice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

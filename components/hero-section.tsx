'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';

interface HeroSectionProps {
  onSearch?: (query: string) => void;
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchQuery);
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
          minHeight: '648px',
          borderRadius: '20px',
        }}
      >
        {/* Background image - full coverage, positioned to show books on right */}
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Banner-ZhK2kPEv1b5QDmqxieqnpXP8KuMipa.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
          style={{
            objectFit: 'cover',
            objectPosition: 'right center',
          }}
        />
        
        {/* Content overlay - positioned on left 50% */}
        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 md:py-16 lg:py-20">
          <div className="w-full md:w-1/2">
            {/* Headline - 75px, line-height 70px, color #24076D, exactly 2 lines */}
            <h1 
              className="font-normal tracking-tight mb-8 whitespace-nowrap"
              style={{
                fontSize: '75px',
                lineHeight: '70px',
                color: '#24076D',
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            >
              Trusted learning.
              <br />
              Better primary care.
            </h1>

            {/* Search bar - 692px x 73px, pill shape with 140px radius */}
            <div 
              className="flex mb-8 bg-white shadow-lg"
              style={{ 
                width: '692px',
                maxWidth: '100%',
                height: '73px',
                borderRadius: '140px',
              }}
            >
              <input
                type="text"
                placeholder="Search Our Chapters"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-0 pl-8 pr-4 focus:outline-none placeholder:text-[#8D8D9E]"
                style={{
                  fontSize: '20px',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  color: '#13043F',
                  borderRadius: '140px 0 0 140px',
                }}
                aria-label="Search chapters"
              />
              {/* Search button - 185px x 73px, #6914FF, 141px radius */}
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 font-normal hover:opacity-90 transition-opacity"
                style={{
                  width: '185px',
                  height: '73px',
                  backgroundColor: '#6914FF',
                  color: '#FFFFFF',
                  fontSize: '20px',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  borderRadius: '141px',
                }}
              >
                Search
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Tagline - 19px, color #13043F */}
            <p 
              className="leading-relaxed font-normal"
              style={{
                fontSize: '19px',
                color: '#13043F',
                fontFamily: 'Inter, system-ui, sans-serif',
                maxWidth: '500px',
              }}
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

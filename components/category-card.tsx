'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CategoryCardProps } from '@/types/category';

// Helper function to decode HTML entities
function decodeHtmlEntities(text: string): string {
  if (!text) return '';
  const textarea = typeof document !== 'undefined' 
    ? document.createElement('textarea')
    : null;
  if (textarea) {
    textarea.innerHTML = text;
    return textarea.value;
  }
  // Fallback for server-side
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—');
}

// Wave SVG component for hover state - using exact SVG from design
function WaveDecoration({ color }: { color: string }) {
  return (
    <svg 
      width="146" 
      height="212" 
      viewBox="0 0 146 212" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-0 right-0"
      style={{ pointerEvents: 'none' }}
    >
      <g clipPath="url(#clip0_wave)">
        <path 
          d="M-34.7335 283.349C-50.1344 275.703 -56.4341 257.029 -48.7863 241.625C-48.1737 240.393 -47.4781 239.202 -46.7193 238.06C-45.9676 236.967 -45.1536 235.888 -44.2757 234.893C-43.3979 233.897 -42.4649 232.966 -41.4751 232.095C-40.5053 231.233 -39.4667 230.437 -38.39 229.716C-37.2899 228.973 -36.1429 228.25 -34.9285 227.736C-34.3974 227.51 -33.8392 227.299 -33.301 227.096C-32.4414 226.774 -31.5761 226.469 -30.7158 226.182C-29.4525 225.743 -28.1854 225.342 -26.923 224.942C-26.903 224.933 -26.8615 224.92 -26.8385 224.913C-13.9461 220.807 16.6375 212.147 88.8409 194.428L88.8421 194.441L88.8226 194.5C71.2996 251.859 35.537 289.847 -20.6014 286.613C-20.6014 286.613 -25.4135 286.133 -27.2255 285.944C-27.2635 285.935 -27.2984 285.929 -27.3334 285.922C-27.379 285.913 -27.4246 285.905 -27.4702 285.896L-27.4186 285.908C-27.4368 285.906 -27.4565 285.899 -27.4778 285.896C-29.9392 285.373 -32.3817 284.528 -34.7337 283.357L-34.7335 283.349Z" 
          fill={color}
        />
        <path 
          d="M264.659 114.36C257.166 129.455 245.412 141.036 231.578 148.377C231.578 148.377 231.521 148.42 231.383 148.49C228.753 150.099 198.504 167.756 104.81 190.518C99.2893 191.863 93.9757 193.151 88.8809 194.411L88.8422 194.441L88.8501 194.425C93.9335 177.785 97.4813 159.528 99.5379 140.163C105.921 80.1539 125.642 45.3484 125.642 45.3484C144.703 6.95429 191.259 -8.71662 229.653 10.3439C230.433 10.7306 231.206 11.1293 231.971 11.5432C232.735 11.9525 233.494 12.3784 234.243 12.8149C234.987 13.2481 235.727 13.695 236.458 14.1525C237.182 14.6067 237.901 15.073 238.613 15.5514C239.319 16.0267 240.018 16.514 240.709 17.0118C241.396 17.508 242.074 18.0147 242.745 18.5334C243.411 19.049 244.07 19.5767 244.721 20.1119C245.368 20.6484 246.007 21.1925 246.633 21.7454C247.26 22.2984 247.877 22.8618 248.485 23.4358C249.09 24.0081 249.687 24.588 250.274 25.1783C250.859 25.767 251.436 26.3632 251.999 26.9713C252.563 27.5764 253.115 28.1904 253.659 28.8118C254.201 29.4317 254.733 30.0621 255.257 30.6999C255.778 31.3362 256.287 31.9814 256.788 32.634C257.285 33.285 257.776 33.9435 258.253 34.611C258.733 35.2754 259.196 35.9471 259.651 36.6293C260.107 37.3084 260.553 37.9935 260.985 38.6875C261.42 39.3784 261.839 40.0767 262.25 40.7824C262.659 41.4866 263.059 42.1982 263.446 42.9141C263.833 43.63 264.209 44.3518 264.574 45.0795C264.939 45.8072 265.29 46.5392 265.634 47.2786C265.974 48.0165 266.304 48.7602 266.624 49.5068C266.94 50.2549 267.25 51.0074 267.541 51.7656C267.837 52.5224 268.119 53.2835 268.387 54.0488C268.658 54.8158 268.917 55.584 269.161 56.3596C269.406 57.1321 269.641 57.9106 269.861 58.6933C270.083 59.473 270.293 60.2616 270.489 61.0469C270.687 61.8367 270.872 62.6279 271.045 63.4203C271.217 64.2158 271.379 65.0141 271.526 65.8121C271.674 66.6147 271.809 67.414 271.933 68.2191C272.057 69.0243 272.164 69.8322 272.264 70.6399C272.361 71.4506 272.444 72.2611 272.518 73.0743C272.591 73.8876 272.648 74.7036 272.694 75.5179C272.738 76.3351 272.773 77.1553 272.792 77.9705C272.814 78.7902 272.823 79.6086 272.818 80.4254C272.816 81.2452 272.799 82.068 272.768 82.8834C272.739 83.7048 272.698 84.5234 272.643 85.3389C272.588 86.1574 272.519 86.9774 272.439 87.7885C272.358 88.6041 272.265 89.4167 272.159 90.2249C272.053 91.0375 271.934 91.8442 271.803 92.6494C271.672 93.4546 271.526 94.2554 271.37 95.0502C271.213 95.8479 271.044 96.6413 270.862 97.4316C270.678 98.2234 270.484 99.0093 270.276 99.7922C270.069 100.575 269.849 101.352 269.617 102.125C269.384 102.899 269.14 103.667 268.883 104.431C268.626 105.195 268.356 105.952 268.075 106.705C267.794 107.458 267.499 108.203 267.192 108.945C266.886 109.684 266.568 110.419 266.238 111.148C265.908 111.876 265.563 112.598 265.209 113.314C265.028 113.665 264.846 114.014 264.659 114.36Z" 
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_wave">
          <rect width="368.427" height="368.427" fill="white" transform="translate(33.45 -95) rotate(27.7333)"/>
        </clipPath>
      </defs>
    </svg>
  );
}

export function CategoryCard({
  title,
  description,
  image,
  slug,
  accentColor,
  hoverBackgroundColor,
  compact = false,
}: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const decodedDescription = decodeHtmlEntities(description || '');
  const waveColor = accentColor || '#6914FF';
  const hasCustomHoverBg = !!hoverBackgroundColor;
  const cardWidth = compact ? '280px' : '390px';
  const cardHeight = compact ? '240px' : '289px';
  const hoverBgColor = hoverBackgroundColor || '#FFFFFF';
  const hoverTextColor = hasCustomHoverBg ? '#FFFFFF' : '#24076D';
  const hoverDescColor = hasCustomHoverBg ? '#FFFFFF' : '#13043F';
  const hoverBtnBgColor = hasCustomHoverBg ? '#FFFFFF' : '#24076D';
  const hoverBtnTextColor = hasCustomHoverBg ? '#24076D' : '#FFFFFF';

  return (
    <Link
      href={`/contents?category=${slug}`}
      className="block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article
        className="relative overflow-hidden"
        style={{
          width: cardWidth,
          height: cardHeight,
          borderRadius: '12px',
          transition: 'all 300ms ease',
        }}
      >
        {/* Default state - Image background */}
        <div
          className="absolute inset-0"
          style={{
            opacity: isHovered ? 0 : 1,
            transition: 'opacity 300ms ease',
          }}
        >
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="390px"
            />
          ) : (
            <div 
              className="absolute inset-0"
              style={{ backgroundColor: '#E5E5E5' }}
            />
          )}
          
          {/* Default state title and button */}
          <div 
            className="absolute top-0 left-0 p-5 flex flex-col"
            style={{ maxWidth: '85%' }}
          >
            <h3 
              style={{
                fontFamily: 'var(--font-sans), Inter, sans-serif',
                fontSize: '25px',
                lineHeight: '28px',
                fontWeight: 400,
                color: '#24076D',
                marginBottom: '12px',
              }}
            >
              {title}
            </h3>
            <button
              type="button"
              className="flex items-center justify-center"
              style={{
                width: '145px',
                height: '35px',
                backgroundColor: '#24076D',
                borderRadius: '100px',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                color: '#FFFFFF',
              }}
            >
              Browse Articles
            </button>
          </div>
        </div>

        {/* Hover state - Dynamic background with description */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: hoverBgColor,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 300ms ease',
            pointerEvents: isHovered ? 'auto' : 'none',
          }}
        >
          {/* Wave decoration at bottom-right */}
          <WaveDecoration color={waveColor} />
          
          {/* Hover state content */}
          <div 
            className="absolute top-0 left-0 p-5 flex flex-col"
            style={{ maxWidth: '70%', zIndex: 1 }}
          >
            <h3 
              style={{
                fontFamily: 'var(--font-sans), Inter, sans-serif',
                fontSize: '25px',
                lineHeight: '28px',
                fontWeight: 400,
                color: hoverTextColor,
                marginBottom: '12px',
              }}
            >
              {title}
            </h3>
            
            {decodedDescription && (
              <p
                style={{
                  fontFamily: 'var(--font-sans), Inter, sans-serif',
                  fontSize: '14px',
                  lineHeight: '20px',
                  fontWeight: 400,
                  color: hoverDescColor,
                  marginBottom: '16px',
                }}
              >
                {decodedDescription}
              </p>
            )}
            
            <button
              type="button"
              className="flex items-center justify-center"
              style={{
                width: '145px',
                height: '35px',
                backgroundColor: hoverBtnBgColor,
                borderRadius: '100px',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                color: hoverBtnTextColor,
              }}
            >
              Browse All Articles
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}

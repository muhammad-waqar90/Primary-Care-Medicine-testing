"use client";

import { useState, useEffect } from 'react';

interface SubCategory {
  id: number;
  name: string;
  slug: string;
  accentColor: string;
}

interface WPCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  acf: {
    accent_colour: string | null;
  };
}

interface SectionsSidebarProps {
  selectedSlug?: string | null;
  onSectionChange?: (slug: string, name: string) => void;
}

// Decode HTML entities
function decodeHtmlEntities(text: string): string {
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

export function SectionsSidebar({ 
  selectedSlug,
  onSectionChange 
}: SectionsSidebarProps) {
  const [subcategories, setSubcategories] = useState<SubCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(selectedSlug || null);

  useEffect(() => {
    async function fetchSubcategories() {
      try {
        const response = await fetch(
          'https://primarycaremedicine.itroadway.com/wp-json/wp/v2/categories?per_page=20'
        );
        const data: WPCategory[] = await response.json();
        
        // Filter to only subcategories (parent !== 0)
        const subs = data
          .filter((cat) => cat.parent !== 0)
          .map((cat) => ({
            id: cat.id,
            name: decodeHtmlEntities(cat.name),
            slug: cat.slug,
            accentColor: cat.acf?.accent_colour || '#E85A24', // default orange
          }));
        
        setSubcategories(subs);
        
        // Set first subcategory as active by default if none selected
        if (subs.length > 0 && !selectedSlug) {
          setActiveSlug(subs[0].slug);
          onSectionChange?.(subs[0].slug, subs[0].name);
        }
      } catch (error) {
        console.error('Error fetching subcategories:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchSubcategories();
  }, []);

  // Update active slug when prop changes
  useEffect(() => {
    if (selectedSlug) {
      setActiveSlug(selectedSlug);
    }
  }, [selectedSlug]);

  const handleSectionClick = (section: SubCategory) => {
    setActiveSlug(section.slug);
    onSectionChange?.(section.slug, section.name);
  };

  const getTextColor = (section: SubCategory) => {
    const isActive = section.slug === activeSlug;
    const isHovered = section.slug === hoveredSlug;
    
    if (isActive || isHovered) {
      return section.accentColor;
    }
    return '#13043F';
  };

  return (
    <div
      style={{
        width: '329px',
        height: '703px',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        padding: '24px',
      }}
    >
      {/* Heading */}
      <h3
        style={{
          fontFamily: 'var(--font-sans), Inter, sans-serif',
          fontSize: '25px',
          fontWeight: 600,
          color: '#13043F',
          marginBottom: '24px',
        }}
      >
        Sections
      </h3>

      {/* Section list */}
      {loading ? (
        <p style={{ color: '#13043F', fontSize: '14px' }}>Loading sections...</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {subcategories.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                onClick={() => handleSectionClick(section)}
                onMouseEnter={() => setHoveredSlug(section.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className="text-left w-full transition-colors duration-200"
                style={{
                  fontFamily: 'var(--font-sans), Inter, sans-serif',
                  fontSize: '19px',
                  fontWeight: section.slug === activeSlug ? 600 : 400,
                  color: getTextColor(section),
                  lineHeight: '1.4',
                }}
              >
                {section.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

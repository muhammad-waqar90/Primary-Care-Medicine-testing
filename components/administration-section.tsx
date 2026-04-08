'use client';

import { useEffect, useState } from 'react';
import { CategoryCard } from '@/components/category-card';
import { WPCategory, Category, transformCategory } from '@/types/category';

const ADMINISTRATION_PARENT_ID = 11;
const API_ENDPOINT = 'https://primarycaremedicine.itroadway.com/wp-json/wp/v2/categories?per_page=20';

export function AdministrationSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(API_ENDPOINT);
        const data: WPCategory[] = await response.json();
        
        // Filter for Administration subcategories (parent ID = 11)
        const adminCategories = data
          .filter((cat) => cat.parent === ADMINISTRATION_PARENT_ID)
          .map((cat) => transformCategory(cat, 'administration'));
        
        setCategories(adminCategories);
      } catch (error) {
        console.error('Failed to fetch administration categories:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return (
    <section 
      className="w-full bg-white relative overflow-hidden"
      style={{ minHeight: '532px', paddingBottom: '48px' }}
    >
      {/* Background shape */}
      <img
        src="/images/admin-bg-shape.svg"
        alt=""
        style={{
          position: 'absolute',
          top: '-50%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1417px',
          height: '1417px',
          pointerEvents: 'none',
          opacity: 0.5,
        }}
      />
      <div className="container mx-auto px-4 relative" style={{ zIndex: 1 }}>
        <h2 
          className="text-center pt-12 pb-8"
          style={{ 
            fontFamily: '"Agenda", Inter, sans-serif',
            fontSize: '55px',
            color: '#2F0B9E'
          }}
        >
          Administration
        </h2>
        
        {loading ? (
          <div className="text-[#2F0B9E] text-center">Loading categories...</div>
        ) : (
          <div 
            className="flex flex-wrap justify-center"
            style={{ 
              gap: '20px',
              maxWidth: '1200px', 
              margin: '0 auto',
            }}
          >
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                title={category.title}
                description={category.description}
                image={category.image}
                slug={category.slug}
                accentColor={category.accentColor}
                hoverBackgroundColor={category.hoverBackgroundColor}
                group={category.group}
                compact
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

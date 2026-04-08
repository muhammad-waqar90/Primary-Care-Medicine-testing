'use client';

import { useEffect, useState } from 'react';
import { CategoryCard } from '@/components/category-card';
import { Category, transformCategory } from '@/types/category';
import { fetchCategories as fetchWPCategories } from '@/services/wordpress';
import { ADMINISTRATION_PARENT_ID } from '@/constants';

export function AdministrationSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await fetchWPCategories();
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

    loadCategories();
  }, []);

  return (
    <section 
      className="w-full bg-white"
      style={{ minHeight: '532px', paddingBottom: '48px' }}
    >
      <div className="container mx-auto px-4">
        <h2 
          className="text-center pt-12 pb-8"
          style={{ 
            fontFamily: 'inherit',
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
              maxWidth: '1320px', 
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

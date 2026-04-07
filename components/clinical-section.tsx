'use client';

import { useEffect, useState } from 'react';
import { CategoryCard } from '@/components/category-card';
import { WPCategory, Category, transformCategory } from '@/types/category';

const CLINICAL_PARENT_ID = 1;
const API_ENDPOINT = 'https://primarycaremedicine.itroadway.com/wp-json/wp/v2/categories?per_page=20';

export function ClinicalSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(API_ENDPOINT);
        const data: WPCategory[] = await response.json();
        
        // Filter for Clinical subcategories (parent ID = 1)
        const clinicalCategories = data
          .filter((cat) => cat.parent === CLINICAL_PARENT_ID)
          .map((cat) => transformCategory(cat, 'clinical'));
        
        setCategories(clinicalCategories);
      } catch (error) {
        console.error('Failed to fetch clinical categories:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  return (
    <section 
      className="w-full bg-[#24076D]"
      style={{ minHeight: '898px', paddingBottom: '48px' }}
    >
      <div className="container mx-auto px-4">
        <h2 
          className="text-center pt-12 pb-8"
          style={{ 
            fontFamily: '"Agenda", Inter, sans-serif',
            fontSize: '55px',
            color: '#FFFFFF'
          }}
        >
          Clinical
        </h2>
        
        {loading ? (
          <div className="text-white text-center">Loading categories...</div>
        ) : (
          <div 
            className="flex flex-wrap justify-center"
            style={{ 
              gap: '20px',
              maxWidth: '1230px', 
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
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

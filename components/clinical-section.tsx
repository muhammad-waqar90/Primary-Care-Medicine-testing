'use client';

import { useEffect, useState } from 'react';
import { CategoryCard } from '@/components/category-card';
import { Category, transformCategory } from '@/types/category';
import { fetchCategories as fetchWPCategories } from '@/services/wordpress';
import { CLINICAL_PARENT_ID } from '@/constants';

export function ClinicalSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await fetchWPCategories();
        const clinicalCategories = data
          .filter((cat) => cat.parent === CLINICAL_PARENT_ID)
          .map((cat) => transformCategory(cat, 'clinical'));
        setCategories(clinicalCategories);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  return (
    <section 
      className="w-full bg-[#24076D]"
      style={{ paddingBottom: '48px' }}
    >
      <div className="mx-auto px-4" style={{ maxWidth: '1392px' }}>
        <h2 
          className="text-center pt-8 sm:pt-12 pb-6 sm:pb-8 text-[36px] sm:text-[45px] lg:text-[55px]"
          style={{ color: '#FFFFFF' }}
        >
          Clinical
        </h2>
        
        {loading ? (
          <div className="text-white text-center">Loading categories...</div>
        ) : (
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center"
            style={{ maxWidth: '1230px', margin: '0 auto' }}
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

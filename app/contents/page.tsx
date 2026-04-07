"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { HeaderWithSearch } from '@/components/header-with-search';
import { CategoryHeroSection } from '@/components/category-hero-section';
import { SortBar } from '@/components/sort-bar';
import { SectionsSidebar } from '@/components/sections-sidebar';
import { ArticleList } from '@/components/article-list';
import { Footer } from '@/components/footer';

interface WPCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  acf: {
    accent_colour: string | null;
    category_banner: string | null;
  };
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

function ContentsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categorySlug = searchParams.get('category');
  
  const [categoryTitle, setCategoryTitle] = useState<string>("");
  const [categoryBanner, setCategoryBanner] = useState<string | null>(null);
  const [categoryAccentColor, setCategoryAccentColor] = useState<string | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(categorySlug);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [categories, setCategories] = useState<WPCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch categories on mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(
          'https://primarycaremedicine.itroadway.com/wp-json/wp/v2/categories?per_page=20'
        );
        const data: WPCategory[] = await response.json();
        setCategories(data);
        
        // Filter to subcategories only
        const subcategories = data.filter((cat) => cat.parent !== 0);
        
        if (categorySlug) {
          // Find category matching the URL slug
          const matchingCategory = subcategories.find((cat) => cat.slug === categorySlug);
          if (matchingCategory) {
            setCategoryTitle(decodeHtmlEntities(matchingCategory.name));
            setCategoryBanner(matchingCategory.acf?.category_banner || null);
            setCategoryAccentColor(matchingCategory.acf?.accent_colour || null);
            setSelectedSlug(matchingCategory.slug);
            setSelectedCategoryId(matchingCategory.id);
          } else if (subcategories.length > 0) {
            // Fallback to first subcategory if slug not found
            setCategoryTitle(decodeHtmlEntities(subcategories[0].name));
            setCategoryBanner(subcategories[0].acf?.category_banner || null);
            setCategoryAccentColor(subcategories[0].acf?.accent_colour || null);
            setSelectedSlug(subcategories[0].slug);
            setSelectedCategoryId(subcategories[0].id);
          }
        } else if (subcategories.length > 0) {
          // Default to first subcategory
          setCategoryTitle(decodeHtmlEntities(subcategories[0].name));
          setCategoryBanner(subcategories[0].acf?.category_banner || null);
          setCategoryAccentColor(subcategories[0].acf?.accent_colour || null);
          setSelectedSlug(subcategories[0].slug);
          setSelectedCategoryId(subcategories[0].id);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, [categorySlug]);

  const handleSectionChange = (slug: string, name: string) => {
    setCategoryTitle(name);
    setSelectedSlug(slug);
    // Find the category to get its banner, accent color, and ID
    const selectedCategory = categories.find((cat) => cat.slug === slug);
    setCategoryBanner(selectedCategory?.acf?.category_banner || null);
    setCategoryAccentColor(selectedCategory?.acf?.accent_colour || null);
    setSelectedCategoryId(selectedCategory?.id || null);
    // Update URL without full page reload
    router.push(`/contents?category=${slug}`, { scroll: false });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderWithSearch />

      {/* Full page gradient background from below header to footer */}
      <main 
        className="flex-1"
        style={{
          background: 'linear-gradient(180deg, #EEECF0 0%, #FFFFFF 69%, #F3F3F3 100%)',
        }}
      >
        {/* Hero sits on top of gradient */}
        <div className="py-6">
          <CategoryHeroSection 
            title={categoryTitle || "Loading..."} 
            backgroundImage={categoryBanner || undefined}
            accentColor={categoryAccentColor || undefined}
          />
        </div>

        {/* Content Area - transparent, shows gradient behind */}
        <div className="flex justify-center px-4">
          <div style={{ width: '1242px', maxWidth: '100%' }}>
            {/* Sort Bar - Full Width */}
            <SortBar 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage}
            />

            {/* Two Column Layout - 46px below sort bar */}
            <div className="flex gap-8" style={{ marginTop: '46px' }}>
              {/* Sections Sidebar */}
              <SectionsSidebar 
                selectedSlug={selectedSlug}
                onSectionChange={handleSectionChange}
              />

              {/* Article List Area */}
              <div className="flex-1">
                <ArticleList 
                  categoryId={selectedCategoryId}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  onTotalPagesChange={setTotalPages}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ContentsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ContentsPageContent />
    </Suspense>
  );
}

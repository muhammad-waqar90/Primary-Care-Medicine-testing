"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { HeaderWithSearch } from '@/components/header-with-search';
import { CategoryHeroSection } from '@/components/category-hero-section';
import { SortBar } from '@/components/sort-bar';
import { ErrorBoundary } from '@/components/error-boundary';
import { fetchCategories as fetchWPCategories, WPCategory } from '@/services/wordpress';
import { decodeHtmlEntities } from '@/lib/utils';

const SectionsSidebar = dynamic(
  () => import('@/components/sections-sidebar').then((mod) => mod.SectionsSidebar)
);

const ArticleList = dynamic(
  () => import('@/components/article-list').then((mod) => mod.ArticleList)
);

const Footer = dynamic(
  () => import('@/components/footer').then((mod) => mod.Footer)
);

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

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await fetchWPCategories();
        setCategories(data);
        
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
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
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

            {/* Two Column Layout - stacks on mobile */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8" style={{ marginTop: '24px' }}>
              {/* Sections Sidebar */}
              <ErrorBoundary>
                <SectionsSidebar 
                  selectedSlug={selectedSlug}
                  onSectionChange={handleSectionChange}
                />
              </ErrorBoundary>

              {/* Article List Area */}
              <div className="flex-1">
                <ErrorBoundary>
                  <ArticleList 
                  categoryId={selectedCategoryId}
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  onTotalPagesChange={setTotalPages}
                />
                </ErrorBoundary>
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

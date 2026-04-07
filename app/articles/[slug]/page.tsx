import { HeaderWithSearch } from '@/components/header-with-search';
import { TableOfContentsSidebar } from '@/components/table-of-contents-sidebar';
import { ArticleCategorySidebar } from '@/components/article-category-sidebar';
import { ArticleBody } from '@/components/article-body';
import { Footer } from '@/components/footer';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  
  // Mock data for now - this would come from a database or CMS
  const articleTitle = "Oncologic Emergencies: Management & Care";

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
        {/* Content Area */}
        <div className="flex justify-center px-4 py-8">
          <div 
            className="flex gap-12"
            style={{ 
              width: '1242px', 
              maxWidth: '100%',
            }}
          >
            {/* Left Sidebars Column */}
            <div className="flex flex-col gap-6">
              {/* Table of Contents Sidebar */}
              <TableOfContentsSidebar />
              
              {/* Category Sidebar */}
              <ArticleCategorySidebar currentArticle={articleTitle} />
            </div>

            {/* Article Content Area */}
            <div className="flex-1">
              {/* Article Title */}
              <h1
                style={{
                  fontFamily: 'var(--font-sans), Inter, sans-serif',
                  fontSize: '75px',
                  fontWeight: 400,
                  lineHeight: '75px',
                  color: '#E46159',
                  marginBottom: '48px',
                }}
              >
                {articleTitle}
              </h1>

              {/* Article Body Content */}
              <ArticleBody />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

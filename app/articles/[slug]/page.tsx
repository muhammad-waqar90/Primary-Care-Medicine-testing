import { Metadata } from 'next';
import { fetchPostBySlug, fetchCategoryById } from '@/services/wordpress';
import { decodeHtmlEntities } from '@/lib/utils';
import { ArticlePageContent, Section, SubHeading } from '@/components/article-page-content';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

function parseSections(html: string): Section[] {
  const sections: Section[] = [];
  const detailsRegex = /<details[^>]*>\s*<summary>(.*?)<\/summary>([\s\S]*?)<\/details>/gi;
  let match;
  let index = 0;

  while ((match = detailsRegex.exec(html)) !== null) {
    const title = decodeHtmlEntities(match[1].replace(/<[^>]*>/g, '').trim());
    let content = match[2].trim();
    const subHeadings: SubHeading[] = [];

    let subIndex = 0;
    content = content.replace(/<h3[^>]*>(.*?)<\/h3>/gi, (_fullMatch, innerText) => {
      const headingId = `section-${index}-heading-${subIndex}`;
      const headingTitle = decodeHtmlEntities(innerText.replace(/<[^>]*>/g, '').trim());
      subHeadings.push({ id: headingId, title: headingTitle });
      subIndex++;
      return `<h3 id="${headingId}">${innerText}</h3>`;
    });

    sections.push({ id: `section-${index}`, title, content, subHeadings });
    index++;
  }

  return sections;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    return { title: 'Article Not Found' };
  }

  const title = decodeHtmlEntities(post.title.rendered.replace(/<[^>]*>/g, ''));

  return {
    title: `${title} | Primary Care Medicine`,
    description: post.excerpt?.rendered
      ? decodeHtmlEntities(post.excerpt.rendered.replace(/<[^>]*>/g, '').substring(0, 160))
      : undefined,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await fetchPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p style={{ fontSize: '16px', color: '#13043F' }}>Article not found</p>
      </div>
    );
  }

  const articleTitle = decodeHtmlEntities(post.title.rendered.replace(/<[^>]*>/g, ''));
  const sections = parseSections(post.content.rendered);

  let accentColour = '#E46159';
  let categoryId: number | null = null;

  if (post.categories.length > 0) {
    categoryId = post.categories[0];
    try {
      const catData = await fetchCategoryById(categoryId);
      if (catData.acf?.accent_colour) {
        accentColour = catData.acf.accent_colour;
      }
    } catch {
      // Use default accent colour
    }
  }

  return (
    <ArticlePageContent
      articleTitle={articleTitle}
      sections={sections}
      accentColour={accentColour}
      categoryId={categoryId}
    />
  );
}

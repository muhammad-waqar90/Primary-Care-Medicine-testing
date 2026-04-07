// WordPress API response type
export interface WPCategory {
  id: number;
  name: string;
  description: string;
  slug: string;
  parent: number;
  acf: {
    category_image: string | null;
    accent_colour: string | null;
    hover_background_colour: string | null;
  };
}

// Transformed category for our components
export interface Category {
  id: number;
  title: string;
  description: string;
  image: string | null;
  slug: string;
  accentColor: string | null;
  hoverBackgroundColor: string | null;
  group: 'clinical' | 'administration';
}

export interface CategoryCardProps {
  title: string;
  description: string;
  image: string | null;
  slug: string;
  accentColor: string | null;
  hoverBackgroundColor: string | null;
  group: 'clinical' | 'administration';
  compact?: boolean;
}

// Helper function to decode HTML entities
export function decodeHtmlEntities(text: string): string {
  const textArea = typeof document !== 'undefined' 
    ? document.createElement('textarea')
    : null;
  
  if (textArea) {
    textArea.innerHTML = text;
    return textArea.value;
  }
  
  // Fallback for server-side rendering
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

// Transform WP category to our format
export function transformCategory(wpCategory: WPCategory, group: 'clinical' | 'administration'): Category {
  return {
    id: wpCategory.id,
    title: decodeHtmlEntities(wpCategory.name),
    description: decodeHtmlEntities(wpCategory.description.replace(/<[^>]*>/g, '')), // Strip HTML tags
    image: wpCategory.acf?.category_image || null,
    slug: wpCategory.slug,
    accentColor: wpCategory.acf?.accent_colour || null,
    hoverBackgroundColor: wpCategory.acf?.hover_background_colour || null,
    group,
  };
}

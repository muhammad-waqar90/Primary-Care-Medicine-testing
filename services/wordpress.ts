import { API_ENDPOINTS } from '@/config/api';
import { MAX_CATEGORIES_PER_PAGE, ARTICLES_PER_PAGE } from '@/constants';

// ISR revalidation intervals (seconds)
const REVALIDATE_CATEGORIES = 300; // 5 minutes
const REVALIDATE_POSTS = 60; // 1 minute

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  acf?: {
    accent_colour?: string | null;
    category_image?: string | null;
    category_banner?: string | null;
    hover_background_colour?: string | null;
  };
}

export interface WPPost {
  id: number;
  title: { rendered: string };
  date: string;
  excerpt: { rendered: string };
  content: { rendered: string };
  slug: string;
  categories: number[];
  acf?: {
    publication_reference?: string | null;
  };
}

/**
 * Fetch all categories from WordPress.
 */
export async function fetchCategories(): Promise<WPCategory[]> {
  const response = await fetch(`${API_ENDPOINTS.categories}?per_page=${MAX_CATEGORIES_PER_PAGE}`, {
    next: { revalidate: REVALIDATE_CATEGORIES },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`);
  }

  return response.json();
}

/**
 * Fetch a single category by ID.
 */
export async function fetchCategoryById(id: number): Promise<WPCategory> {
  const response = await fetch(`${API_ENDPOINTS.categories}/${id}`, {
    next: { revalidate: REVALIDATE_CATEGORIES },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch category ${id}: ${response.status}`);
  }

  return response.json();
}

/**
 * Fetch posts by category ID with pagination.
 */
export async function fetchPostsByCategory(
  categoryId: number,
  page: number = 1,
  perPage: number = ARTICLES_PER_PAGE
): Promise<WPPost[]> {
  const response = await fetch(
    `${API_ENDPOINTS.posts}?categories=${categoryId}&per_page=${perPage}&page=${page}`,
    { next: { revalidate: REVALIDATE_POSTS } }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch posts: ${response.status}`);
  }

  return response.json();
}

/**
 * Fetch a single post by slug.
 */
export async function fetchPostBySlug(slug: string): Promise<WPPost | null> {
  const response = await fetch(`${API_ENDPOINTS.posts}?slug=${encodeURIComponent(slug)}`, {
    next: { revalidate: REVALIDATE_POSTS },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch post: ${response.status}`);
  }

  const posts: WPPost[] = await response.json();
  return posts.length > 0 ? posts[0] : null;
}

/**
 * Search posts by keyword (no cache — always fresh).
 */
export async function searchPosts(query: string, perPage: number = 50): Promise<WPPost[]> {
  const response = await fetch(
    `${API_ENDPOINTS.posts}?search=${encodeURIComponent(query)}&per_page=${perPage}`,
    { cache: 'no-store' }
  );

  if (!response.ok) {
    throw new Error(`Failed to search posts: ${response.status}`);
  }

  return response.json();
}

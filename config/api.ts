export const API_BASE_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  'https://primarycaremedicine.itroadway.com';

export const API_ENDPOINTS = {
  categories: `${API_BASE_URL}/wp-json/wp/v2/categories`,
  posts: `${API_BASE_URL}/wp-json/wp/v2/posts`,
};

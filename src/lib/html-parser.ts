/**
 * Utility functions to parse and convert HTML to blog content
 */

/**
 * Extract title from HTML
 */
export function extractTitleFromHTML(html: string): string {
  // Try to find title in various HTML structures
  const titleMatch =
    html.match(/<title[^>]*>([^<]+)<\/title>/i) ||
    html.match(/<h1[^>]*>([^<]+)<\/h1>/i) ||
    html.match(/<h2[^>]*>([^<]+)<\/h2>/i) ||
    html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]*name=["']title["'][^>]*content=["']([^"']+)["']/i);

  if (titleMatch && titleMatch[1]) {
    return titleMatch[1].trim();
  }

  return '';
}

/**
 * Extract excerpt/description from HTML
 */
export function extractExcerptFromHTML(html: string): string {
  // Try to find description in meta tags or first paragraph
  const descMatch =
    html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
    html.match(/<p[^>]*>([^<]{50,200})<\/p>/i);

  if (descMatch && descMatch[1]) {
    return descMatch[1].trim().substring(0, 200);
  }

  // Extract text from first paragraph
  const textContent = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return textContent.substring(0, 200);
}

/**
 * Extract main content from HTML (remove scripts, styles, etc.)
 */
export function extractContentFromHTML(html: string): string {
  // Create a temporary div to parse HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Remove script and style elements
  const scripts = doc.querySelectorAll('script, style, noscript');
  scripts.forEach((el) => el.remove());

  // Try to find main content area
  const mainContent =
    doc.querySelector('main') ||
    doc.querySelector('article') ||
    doc.querySelector('.content') ||
    doc.querySelector('#content') ||
    doc.querySelector('body');

  if (mainContent) {
    return mainContent.innerHTML;
  }

  // Fallback: return body content
  return doc.body.innerHTML;
}

/**
 * Extract images from HTML
 */
export function extractImagesFromHTML(html: string): string[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const images = doc.querySelectorAll('img');
  const imageUrls: string[] = [];

  images.forEach((img) => {
    const src = img.getAttribute('src') || img.getAttribute('data-src');
    if (src && !src.startsWith('data:')) {
      imageUrls.push(src);
    }
  });

  return imageUrls;
}

/**
 * Extract tags/keywords from HTML
 */
export function extractTagsFromHTML(html: string): string[] {
  const tags: string[] = [];

  // Try meta keywords
  const keywordsMatch = html.match(
    /<meta[^>]*name=["']keywords["'][^>]*content=["']([^"']+)["']/i
  );
  if (keywordsMatch && keywordsMatch[1]) {
    tags.push(...keywordsMatch[1].split(',').map((t) => t.trim()));
  }

  // Try to find tags in content
  const tagMatches = html.matchAll(/<meta[^>]*property=["']article:tag["'][^>]*content=["']([^"']+)["']/gi);
  for (const match of tagMatches) {
    if (match[1]) {
      tags.push(match[1].trim());
    }
  }

  return tags.filter(Boolean);
}

/**
 * Clean and sanitize HTML content
 */
export function sanitizeHTML(html: string): string {
  // Remove dangerous attributes and tags
  let cleaned = html
    .replace(/on\w+="[^"]*"/gi, '') // Remove event handlers
    .replace(/on\w+='[^']*'/gi, '') // Remove event handlers
    .replace(/javascript:/gi, '') // Remove javascript: URLs
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '') // Remove scripts
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ''); // Remove styles

  return cleaned;
}

/**
 * Convert HTML to blog format
 */
export function convertHTMLToBlog(html: string): {
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  images: string[];
} {
  const cleanedHTML = sanitizeHTML(html);
  const title = extractTitleFromHTML(cleanedHTML);
  const excerpt = extractExcerptFromHTML(cleanedHTML);
  const content = extractContentFromHTML(cleanedHTML);
  const tags = extractTagsFromHTML(cleanedHTML);
  const images = extractImagesFromHTML(cleanedHTML);

  return {
    title: title || 'Untitled Blog',
    excerpt,
    content: content || cleanedHTML,
    tags,
    images
  };
}

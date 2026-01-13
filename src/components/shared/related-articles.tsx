'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getPublishedBlogs } from '@/lib/blogs';
import { demoPosts } from '@/lib/demo-data';
import { BlogDoc, PostDoc } from '@/types/content';

interface RelatedArticlesProps {
  currentSlug: string;
  currentType: 'article' | 'blog';
  tags?: string[];
  category?: string;
  limit?: number;
}

type ContentItem = BlogDoc | PostDoc;

export function RelatedArticles({
  currentSlug,
  currentType,
  tags = [],
  category,
  limit = 3
}: RelatedArticlesProps) {
  const [blogs, setBlogs] = useState<BlogDoc[]>([]);
  const [related, setRelated] = useState<ContentItem[]>([]);

  useEffect(() => {
    loadRelated();
  }, [currentSlug, tags, category]);

  const loadRelated = async () => {
    try {
      const publishedBlogs = await getPublishedBlogs();
      setBlogs(publishedBlogs);

      // Find related content
      let relatedItems: ContentItem[] = [];

      if (currentType === 'blog') {
        // For blogs, show other blogs with similar tags
        const relatedBlogs = blogs
          .filter((b) => b.slug !== currentSlug)
          .filter((b) => {
            if (tags.length === 0) return true;
            return tags.some((tag) => b.tags?.includes(tag));
          })
          .slice(0, limit);
        relatedItems = [...relatedBlogs];
      } else {
        // For articles, show articles in same category
        const relatedPosts = demoPosts
          .filter((p) => p.slug !== currentSlug)
          .filter((p) => !category || p.category === category)
          .slice(0, limit);
        relatedItems = [...relatedPosts];
      }

      // If not enough related items, add more from other types
      if (relatedItems.length < limit) {
        if (currentType === 'blog') {
          const additionalPosts = demoPosts.slice(0, limit - relatedItems.length);
          relatedItems = [...relatedItems, ...additionalPosts];
        } else {
          const additionalBlogs = blogs.slice(0, limit - relatedItems.length);
          relatedItems = [...relatedItems, ...additionalBlogs];
        }
      }

      setRelated(relatedItems.slice(0, limit));
    } catch (error) {
      console.error('Error loading related articles:', error);
    }
  };

  if (related.length === 0) return null;

  const isBlog = (item: ContentItem): item is BlogDoc => {
    return 'excerpt' in item && 'author' in item;
  };

  return (
    <div className="mt-12 pt-8 border-t">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Articles</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {related.map((item) => (
          <Link
            key={item.id}
            href={isBlog(item) ? `/blogs/${item.slug}` : `/articles/${item.slug}`}
            className="block rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition-all hover:border-brand-300 group"
          >
            <h3 className="font-semibold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-2 mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 line-clamp-2 mb-3">
              {isBlog(item) && item.excerpt ? item.excerpt : item.content}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className={`px-2 py-0.5 rounded text-xs ${
                isBlog(item)
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {isBlog(item) ? 'Blog' : 'Article'}
              </span>
              {item.readTimeMinutes && (
                <span>{item.readTimeMinutes} min read</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

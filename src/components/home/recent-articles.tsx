'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { demoPosts } from '@/lib/demo-data';
import { getPublishedBlogs } from '@/lib/blogs';
import { BlogDoc, PostDoc } from '@/types/content';

type ContentItem = BlogDoc | PostDoc;

export function RecentArticles() {
  const [blogs, setBlogs] = useState<BlogDoc[]>([]);
  const posts = demoPosts.slice(0, 3);
  
  // Combine posts and blogs, showing blogs first
  const items: ContentItem[] = [...blogs.slice(0, 3), ...posts].slice(0, 6);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const publishedBlogs = await getPublishedBlogs();
      setBlogs(publishedBlogs);
    } catch (error) {
      console.error('Error loading blogs:', error);
    }
  };

  const isBlog = (item: ContentItem): item is BlogDoc => {
    return 'excerpt' in item && 'author' in item;
  };
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Recent Articles</h2>
        <Link href="/articles" className="text-sm text-brand-600">
          View all
        </Link>
      </div>
      <div className="grid gap-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="rounded border bg-white p-4 shadow-sm hover:shadow transition"
          >
            <h3 className="font-semibold text-slate-900">{item.title}</h3>
            <p className="text-sm text-slate-600 mt-1 line-clamp-2">
              {isBlog(item) && item.excerpt ? item.excerpt : item.content}
            </p>
            <div className="text-xs text-slate-500 mt-2 flex items-center justify-between">
              <span>
                {isBlog(item) 
                  ? 'Blog' 
                  : ('category' in item && item.category) 
                    ? item.category.replace('-', ' ') 
                    : 'Article'}
              </span>
              {item.readTimeMinutes ? (
                <span>{item.readTimeMinutes} min read</span>
              ) : null}
            </div>
            <Link
              href={isBlog(item) ? `/blogs/${item.slug}` : `/articles/${item.slug}`}
              className="text-xs text-brand-600 hover:underline mt-2 inline-block"
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}


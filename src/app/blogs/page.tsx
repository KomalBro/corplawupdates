'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getPublishedBlogs } from '@/lib/blogs';
import { BlogDoc } from '@/types/content';

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<BlogDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      const publishedBlogs = await getPublishedBlogs();
      setBlogs(publishedBlogs);
    } catch (error) {
      console.error('Error loading blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-600">
        Loading blogs...
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Blogs</h1>
        <p className="text-slate-600">
          Insights, articles, and updates on corporate law and compliance.
        </p>
      </div>

      {blogs.length === 0 ? (
        <div className="rounded-lg border bg-white p-12 text-center">
          <div className="text-6xl mb-4">📰</div>
          <p className="text-slate-600 text-lg mb-2">No blogs published yet</p>
          <p className="text-sm text-slate-500">Check back soon for updates!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
              className="group block rounded-lg border bg-white p-6 shadow-sm hover:shadow-lg transition-all hover:border-brand-300"
            >
              {blog.featuredImageUrl && (
                <img
                  src={blog.featuredImageUrl}
                  alt={blog.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors mb-2 line-clamp-2">
                {blog.title}
              </h2>
              {blog.excerpt && (
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
              )}
              <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t">
                <div className="flex items-center gap-3">
                  {blog.author && (
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {blog.author}
                    </span>
                  )}
                  <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                </div>
                {blog.readTimeMinutes && (
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {blog.readTimeMinutes} min
                  </span>
                )}
              </div>
              {blog.tags && blog.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {blog.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded-full bg-slate-100 text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

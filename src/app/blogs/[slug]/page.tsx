'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBlogBySlug } from '@/lib/blogs';
import { BlogDoc } from '@/types/content';
import { getYouTubeEmbedUrl } from '@/lib/imgbb-upload';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { SocialShare } from '@/components/shared/social-share';
import { TableOfContents } from '@/components/shared/table-of-contents';
import { RelatedArticles } from '@/components/shared/related-articles';

interface BlogPageProps {
  params: { slug: string };
}

export default function BlogPage({ params }: BlogPageProps) {
  const [blog, setBlog] = useState<BlogDoc | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlog();
  }, [params.slug]);

  const loadBlog = async () => {
    try {
      setLoading(true);
      const foundBlog = await getBlogBySlug(params.slug);
      setBlog(foundBlog);
    } catch (error) {
      console.error('Error loading blog:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-600">
        Loading blog...
      </div>
    );
  }

  if (!blog) return notFound();

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Blogs', href: '/blogs' },
          { label: blog.title }
        ]}
      />
      
      <div className="grid lg:grid-cols-[1fr_280px] gap-8">
        <article className="prose max-w-none bg-white rounded-lg border shadow-sm p-6 lg:p-8">
          {blog.featuredImageUrl && (
            <img
              src={blog.featuredImageUrl}
              alt={blog.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg mb-6"
            />
          )}

          <h1 className="text-3xl md:text-4xl font-bold mb-4">{blog.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6 pb-4 border-b">
            {blog.author && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                By {blog.author}
              </span>
            )}
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {new Date(blog.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
            {blog.readTimeMinutes && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {blog.readTimeMinutes} min read
              </span>
            )}
            <span className="px-2 py-1 rounded-md bg-brand-100 text-brand-700 text-xs font-medium">
              Blog
            </span>
          </div>

          {blog.excerpt && (
            <div className="bg-slate-50 border-l-4 border-brand-600 p-4 rounded-r-lg mb-6">
              <p className="text-slate-700 italic text-lg">{blog.excerpt}</p>
            </div>
          )}

          {blog.videoUrl && (
            <div className="mb-6 rounded-lg overflow-hidden">
              <iframe
                src={getYouTubeEmbedUrl(blog.videoUrl)}
                title={blog.title}
                className="w-full h-96"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {blog.pdfUrl && (
            <div className="mb-6">
              <a
                href={blog.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors shadow-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span>View PDF Document</span>
              </a>
            </div>
          )}

          <div
            dangerouslySetInnerHTML={{ __html: blog.content }}
            className="prose prose-slate max-w-none"
          />

          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag: string) => (
                  <Link
                    key={tag}
                    href={`/blogs?tag=${tag}`}
                    className="px-3 py-1 text-xs rounded-full bg-slate-100 text-slate-700 hover:bg-brand-100 hover:text-brand-700 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <SocialShare
            url={`/blogs/${blog.slug}`}
            title={blog.title}
            description={blog.excerpt || blog.content}
          />
        </article>

        <aside>
          <TableOfContents content={blog.content} />
        </aside>
      </div>

      <RelatedArticles
        currentSlug={blog.slug}
        currentType="blog"
        tags={blog.tags}
      />
    </div>
  );
}

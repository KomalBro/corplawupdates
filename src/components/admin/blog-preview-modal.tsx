'use client';

import { useEffect } from 'react';
import { BlogDoc } from '@/types/content';
import { getYouTubeEmbedUrl } from '@/lib/imgbb-upload';

interface BlogPreviewModalProps {
  blog: BlogDoc | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BlogPreviewModal({ blog, isOpen, onClose }: BlogPreviewModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !blog) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Blog Preview</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
          
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
            {blog.author && <span>By {blog.author}</span>}
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            {blog.readTimeMinutes && <span>{blog.readTimeMinutes} min read</span>}
            <span className={`px-2 py-1 rounded text-xs ${
              blog.status === 'published'
                ? 'bg-green-100 text-green-700'
                : 'bg-slate-100 text-slate-700'
            }`}>
              {blog.status}
            </span>
          </div>

          {blog.featuredImageUrl && (
            <img
              src={blog.featuredImageUrl}
              alt={blog.title}
              className="w-full h-64 object-cover rounded mb-6"
            />
          )}

          {blog.videoUrl && (
            <div className="mb-6">
              <iframe
                src={getYouTubeEmbedUrl(blog.videoUrl)}
                title={blog.title}
                className="w-full h-96 rounded"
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
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                <span>📄</span>
                <span>View PDF</span>
              </a>
            </div>
          )}

          {blog.excerpt && (
            <p className="text-lg text-slate-700 mb-6 italic">{blog.excerpt}</p>
          )}

          <div
            dangerouslySetInnerHTML={{ __html: blog.content }}
            className="prose prose-slate max-w-none"
          />

          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t">
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs rounded-full bg-slate-100 text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded border hover:bg-slate-50"
          >
            Close
          </button>
          {blog.status === 'published' && (
            <a
              href={`/blogs/${blog.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm rounded bg-brand-600 text-white hover:bg-brand-700"
            >
              View Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

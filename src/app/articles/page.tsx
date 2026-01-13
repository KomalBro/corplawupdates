import Link from 'next/link';
import { demoPosts } from '@/lib/demo-data';

export default function ArticlesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Articles & Compliance Guides</h1>
        <p className="text-slate-600">
          SEO-friendly articles with table of contents, reading time, and share
          actions.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {demoPosts.map((post) => (
          <Link
            key={post.id}
            href={`/articles/${post.slug}`}
            className="group block rounded-lg border bg-white p-6 shadow-sm hover:shadow-lg transition-all hover:border-brand-300"
          >
            {post.heroImageUrl && (
              <img
                src={post.heroImageUrl}
                alt={post.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            )}
            <div className="flex items-start justify-between gap-2 mb-2">
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-2 flex-1">
                {post.title}
              </h2>
              {post.readTimeMinutes && (
                <span className="flex-shrink-0 text-xs text-slate-500 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {post.readTimeMinutes} min
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 mb-4 line-clamp-3">{post.content}</p>
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="px-2 py-1 text-xs rounded-md bg-slate-100 text-slate-700">
                {post.category.replace('-', ' ')}
              </span>
              <span className="text-sm text-brand-600 group-hover:text-brand-700 font-medium">
                Read more →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


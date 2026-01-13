import { notFound } from 'next/navigation';
import Link from 'next/link';
import { demoPosts } from '@/lib/demo-data';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { SocialShare } from '@/components/shared/social-share';
import { TableOfContents } from '@/components/shared/table-of-contents';
import { RelatedArticles } from '@/components/shared/related-articles';

interface ArticlePageProps {
  params: { slug: string };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = demoPosts.find((p) => p.slug === params.slug);
  if (!article) return notFound();

  const content = `
    <p>${article.content}</p>
    <h2>Key Takeaways</h2>
    <ul>
      <li>Follow step-wise compliance to avoid penalties.</li>
      <li>Maintain accurate records for ROC and MCA checks.</li>
      <li>Track due dates via the compliance calendar.</li>
    </ul>
    <h2>Important Considerations</h2>
    <p>Always consult with a qualified professional before making compliance decisions.</p>
  `;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Articles', href: '/articles' },
          { label: article.title }
        ]}
      />
      
      <div className="grid lg:grid-cols-[1fr_280px] gap-8">
        <article className="prose max-w-none bg-white rounded-lg border shadow-sm p-6 lg:p-8">
          {article.heroImageUrl && (
            <img
              src={article.heroImageUrl}
              alt={article.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
          )}
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6 pb-4 border-b">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {new Date(article.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
            <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700">
              {article.category.replace('-', ' ')}
            </span>
            {article.readTimeMinutes && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {article.readTimeMinutes} min read
              </span>
            )}
          </div>

          <div
            dangerouslySetInnerHTML={{ __html: content }}
            className="prose prose-slate max-w-none"
          />

          {article.tags && article.tags.length > 0 && (
            <div className="mt-8 pt-6 border-t">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/articles?tag=${tag}`}
                    className="px-3 py-1 text-xs rounded-full bg-slate-100 text-slate-700 hover:bg-brand-100 hover:text-brand-700 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <SocialShare
            url={`/articles/${article.slug}`}
            title={article.title}
            description={article.content}
          />
        </article>

        <aside>
          <TableOfContents content={content} />
        </aside>
      </div>

      <RelatedArticles
        currentSlug={article.slug}
        currentType="article"
        tags={article.tags}
        category={article.category}
      />
    </div>
  );
}


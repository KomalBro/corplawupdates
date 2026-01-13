import Link from 'next/link';
import { demoMcaUpdates } from '@/lib/demo-data';

export function LatestMcaUpdates() {
  const items = demoMcaUpdates.slice(0, 3);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Latest MCA Updates</h2>
        <Link 
          href="/mca-updates" 
          className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1"
        >
          View all
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/mca-updates#${item.id}`}
            className="block rounded-lg border bg-white p-5 shadow-sm hover:shadow-md transition-all hover:border-brand-300 group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="font-semibold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-2">
                {item.title}
              </h3>
              {item.pinned && (
                <span className="flex-shrink-0 text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-medium">
                  ⭐ Pinned
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 mt-2 line-clamp-2">
              {item.summary}
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500 mt-3 pt-3 border-t">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {item.date}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {item.authority}
              </span>
              {item.pdf_url && (
                <span className="text-brand-600">📄 PDF Available</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


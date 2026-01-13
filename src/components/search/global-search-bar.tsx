'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { demoMcaUpdates, demoPosts } from '@/lib/demo-data';

export function GlobalSearchBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();
  const sample = demoPosts[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center rounded-full border-2 border-slate-200 bg-white shadow-lg focus-within:border-brand-500 focus-within:shadow-xl transition-all">
          <div className="pl-4 pr-2">
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-2 py-4 rounded-l-full focus:outline-none text-slate-900 placeholder-slate-400"
            placeholder="Search MCA updates, articles, compliance guides..."
            aria-label="Search"
          />
          <button
            type="submit"
            className="px-6 py-4 text-sm font-semibold text-white bg-brand-600 rounded-r-full hover:bg-brand-700 transition-colors"
          >
            Search
          </button>
        </div>
      </form>
      <div className="flex items-center justify-center gap-4 text-xs text-slate-500 mt-3">
        <span>Popular:</span>
        <button
          onClick={() => {
            setQuery(sample.title);
            router.push(`/search?q=${encodeURIComponent(sample.title)}`);
          }}
          className="hover:text-brand-600 transition-colors"
        >
          {sample.title}
        </button>
        {demoMcaUpdates[0] && (
          <>
            <span>•</span>
            <button
              onClick={() => {
                setQuery(demoMcaUpdates[0].title);
                router.push(`/search?q=${encodeURIComponent(demoMcaUpdates[0].title)}`);
              }}
              className="hover:text-brand-600 transition-colors"
            >
              {demoMcaUpdates[0].title}
            </button>
          </>
        )}
      </div>
    </div>
  );
}


'use client';

import { useState, useEffect } from 'react';
import { demoMcaUpdates, demoPosts } from '@/lib/demo-data';
import { getPublishedBlogs } from '@/lib/blogs';
import Link from 'next/link';

export function QuickStats() {
  const [blogCount, setBlogCount] = useState(0);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const blogs = await getPublishedBlogs();
        setBlogCount(blogs.length);
      } catch (error) {
        console.error('Error loading blogs:', error);
      }
    };
    loadBlogs();
  }, []);

  const stats = [
    { label: 'MCA Updates', value: demoMcaUpdates.length, href: '/mca-updates', icon: '📢' },
    { label: 'Articles', value: demoPosts.length, href: '/articles', icon: '📝' },
    { label: 'Blogs', value: blogCount, href: '/blogs', icon: '📰' }
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => (
        <Link
          key={stat.label}
          href={stat.href}
          className="rounded-lg border bg-white p-4 text-center hover:shadow-md transition-shadow group"
        >
          <div className="text-2xl mb-2">{stat.icon}</div>
          <div className="text-2xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
            {stat.value}
          </div>
          <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
        </Link>
      ))}
    </div>
  );
}

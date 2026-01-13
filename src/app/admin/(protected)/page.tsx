'use client';

import { AdminShell } from '@/components/admin/admin-shell';
import { demoMcaUpdates, demoPosts, demoCompliances } from '@/lib/demo-data';
import Link from 'next/link';
import { useState } from 'react';

export default function AdminDashboard() {
  const [blogs] = useState<any[]>([]); // Will be fetched from Firestore
  const publishedPosts = demoPosts.filter((p) => p.status === 'published').length;
  const draftPosts = demoPosts.filter((p) => p.status === 'draft').length;
  const publishedBlogs = blogs.filter((b) => b.status === 'published').length;
  const draftBlogs = blogs.filter((b) => b.status === 'draft').length;
  const pinnedUpdates = demoMcaUpdates.filter((u) => u.pinned).length;
  const recentPosts = demoPosts.slice(0, 5);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <div className="text-sm text-slate-500">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Posts"
            value={demoPosts.length}
            subtitle={`${publishedPosts} published, ${draftPosts} drafts`}
            icon="📝"
            color="blue"
            href="/admin/posts"
          />
          <StatCard
            title="MCA Updates"
            value={demoMcaUpdates.length}
            subtitle={`${pinnedUpdates} pinned`}
            icon="📢"
            color="purple"
            href="/admin/mca-updates"
          />
          <StatCard
            title="Compliance Items"
            value={demoCompliances.length}
            subtitle="Active items"
            icon="📅"
            color="green"
            href="/admin/compliances"
          />
          <StatCard
            title="Total Blogs"
            value={blogs.length}
            subtitle={`${publishedBlogs} published, ${draftBlogs} drafts`}
            icon="📰"
            color="indigo"
            href="/admin/blogs"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Posts */}
          <div className="rounded border bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-800">Recent Posts</h2>
              <Link
                href="/admin/posts"
                className="text-sm text-brand-600 hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="space-y-3">
              {recentPosts.length === 0 ? (
                <p className="text-sm text-slate-500">No posts yet</p>
              ) : (
                recentPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between p-2 rounded hover:bg-slate-50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">
                        {post.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {new Date(post.createdAt).toLocaleDateString()} · {post.category}
                      </p>
                    </div>
                    <span
                      className={`ml-2 px-2 py-1 text-xs rounded ${
                        post.status === 'published'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded border bg-white p-5 shadow-sm">
            <h2 className="font-semibold mb-4 text-slate-800">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/admin/posts"
                className="block px-4 py-2 text-sm rounded border hover:bg-slate-50 transition-colors"
              >
                ➕ Create New Post
              </Link>
              <Link
                href="/admin/blogs"
                className="block px-4 py-2 text-sm rounded border hover:bg-slate-50 transition-colors"
              >
                📰 Create New Blog
              </Link>
              <Link
                href="/admin/mca-updates"
                className="block px-4 py-2 text-sm rounded border hover:bg-slate-50 transition-colors"
              >
                📢 Add MCA Update
              </Link>
              <Link
                href="/admin/compliances"
                className="block px-4 py-2 text-sm rounded border hover:bg-slate-50 transition-colors"
              >
                📅 Add Compliance Item
              </Link>
              <Link
                href="/admin/settings"
                className="block px-4 py-2 text-sm rounded border hover:bg-slate-50 transition-colors"
              >
                ⚙️ Site Settings
              </Link>
            </div>
          </div>
        </div>

        {/* Next Actions */}
        <div className="rounded border bg-white p-5 shadow-sm">
          <h2 className="font-semibold mb-3 text-slate-800">Next Actions</h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-slate-400">•</span>
              <span>Publish latest MCA circulars with PDF links.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400">•</span>
              <span>Update compliance calendar for upcoming month.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-slate-400">•</span>
              <span>Review scheduled posts and SEO metadata.</span>
            </li>
            {draftPosts > 0 && (
              <li className="flex items-start gap-2">
                <span className="text-slate-400">•</span>
                <span>
                  Review and publish {draftPosts} draft {draftPosts === 1 ? 'post' : 'posts'}.
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  color,
  href
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: string;
  color: 'blue' | 'purple' | 'green' | 'orange' | 'indigo';
  href?: string;
}) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700'
  };

  const content = (
    <div className={`rounded border p-4 ${href ? 'cursor-pointer hover:shadow-md transition-shadow' : ''}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-xs px-2 py-1 rounded ${colorClasses[color]}`}>{title}</span>
      </div>
      <div className="text-3xl font-bold text-slate-800 mb-1">{value}</div>
      <div className="text-xs text-slate-500">{subtitle}</div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}


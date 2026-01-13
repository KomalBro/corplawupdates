'use client';

import { useState, useMemo } from 'react';
import { AdminShell } from '@/components/admin/admin-shell';
import { demoPosts } from '@/lib/demo-data';
import { PostDoc } from '@/types/content';
import { v4 as uuid } from 'uuid';
import toast from 'react-hot-toast';
import { ImageUploader } from '@/components/admin/image-uploader';

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<PostDoc[]>(demoPosts);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [selectedPosts, setSelectedPosts] = useState<Set<string>>(new Set());
  const [draft, setDraft] = useState<Partial<PostDoc>>({
    title: '',
    slug: '',
    content: '',
    category: 'company-formation',
    status: 'draft',
    tags: []
  });

  // Filter posts based on search and status
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [posts, searchQuery, statusFilter]);

  const savePost = () => {
    if (!draft.title || !draft.slug) {
      toast.error('Title and slug are required');
      return;
    }
    const newPost: PostDoc = {
      id: uuid(),
      title: draft.title!,
      slug: draft.slug!,
      content: draft.content ?? '',
      category: (draft.category as PostDoc['category']) ?? 'company-formation',
      tags: draft.tags ?? [],
      status: (draft.status as PostDoc['status']) ?? 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      seo: draft.seo,
      heroImageUrl: draft.heroImageUrl
    };
    setPosts([newPost, ...posts]);
    setDraft({ title: '', slug: '', content: '', tags: [], status: 'draft' });
    toast.success('Post saved successfully');
  };

  const handleBulkDelete = () => {
    if (selectedPosts.size === 0) {
      toast.error('No posts selected');
      return;
    }
    if (!confirm(`Delete ${selectedPosts.size} selected post(s)?`)) return;
    setPosts((p) => p.filter((post) => !selectedPosts.has(post.id)));
    setSelectedPosts(new Set());
    toast.success(`${selectedPosts.size} post(s) deleted`);
  };

  const handleBulkStatusChange = (newStatus: 'draft' | 'published') => {
    if (selectedPosts.size === 0) {
      toast.error('No posts selected');
      return;
    }
    setPosts((p) =>
      p.map((post) =>
        selectedPosts.has(post.id)
          ? { ...post, status: newStatus, updatedAt: new Date().toISOString() }
          : post
      )
    );
    setSelectedPosts(new Set());
    toast.success(`${selectedPosts.size} post(s) updated`);
  };

  const handleExport = () => {
    const dataToExport = filteredPosts.map((post) => ({
      title: post.title,
      slug: post.slug,
      category: post.category,
      status: post.status,
      tags: post.tags.join(', '),
      createdAt: post.createdAt,
      updatedAt: post.updatedAt
    }));

    const csv = [
      ['Title', 'Slug', 'Category', 'Status', 'Tags', 'Created', 'Updated'],
      ...dataToExport.map((post) => [
        post.title,
        post.slug,
        post.category,
        post.status,
        post.tags,
        post.createdAt,
        post.updatedAt
      ])
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `posts-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Posts exported successfully');
  };

  const toggleSelectPost = (postId: string) => {
    setSelectedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const toggleSelectAll = () => {
    if (selectedPosts.size === filteredPosts.length) {
      setSelectedPosts(new Set());
    } else {
      setSelectedPosts(new Set(filteredPosts.map((p) => p.id)));
    }
  };

  return (
    <AdminShell>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Posts</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="px-3 py-2 text-sm rounded border hover:bg-slate-50"
            >
              Export CSV
            </button>
            <button
              onClick={savePost}
              className="px-3 py-2 text-sm rounded bg-brand-600 text-white"
            >
              Save draft
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="rounded border bg-white p-4 shadow-sm">
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'all' | 'draft' | 'published')
                }
                className="w-full border rounded px-3 py-2"
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedPosts.size > 0 && (
          <div className="rounded border bg-blue-50 border-blue-200 p-3 flex items-center justify-between">
            <span className="text-sm text-blue-800">
              {selectedPosts.size} post(s) selected
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleBulkStatusChange('published')}
                className="px-3 py-1 text-xs rounded bg-green-600 text-white"
              >
                Publish Selected
              </button>
              <button
                onClick={() => handleBulkStatusChange('draft')}
                className="px-3 py-1 text-xs rounded bg-slate-600 text-white"
              >
                Mark as Draft
              </button>
              <button
                onClick={handleBulkDelete}
                className="px-3 py-1 text-xs rounded bg-red-600 text-white"
              >
                Delete Selected
              </button>
              <button
                onClick={() => setSelectedPosts(new Set())}
                className="px-3 py-1 text-xs rounded border"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        <div className="rounded border bg-white p-4 shadow-sm space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Title</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.title ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Slug</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.slug ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, slug: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-600">Content</label>
            <textarea
              className="w-full border rounded px-3 py-2 h-28"
              value={draft.content ?? ''}
              onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
            />
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Category</label>
              <select
                className="w-full border rounded px-3 py-2"
                value={draft.category}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, category: e.target.value as PostDoc['category'] }))
                }
              >
                <option value="company-formation">Company Formation</option>
                <option value="roc-compliances">ROC Compliances</option>
                <option value="annual-filings">Annual Filings</option>
                <option value="amendments">Amendments</option>
                <option value="case-laws">Case Laws</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Status</label>
              <select
                className="w-full border rounded px-3 py-2"
                value={draft.status}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, status: e.target.value as PostDoc['status'] }))
                }
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Tags (comma)</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.tags?.join(', ') ?? ''}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    tags: e.target.value
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                  }))
                }
              />
            </div>
          </div>
          <div className="space-y-3">
            <ImageUploader
              value={draft.heroImageUrl}
              onChange={(url) => setDraft((d) => ({ ...d, heroImageUrl: url }))}
              folder="posts"
              label="Hero Image"
            />
            {draft.heroImageUrl && (
              <div className="text-xs text-slate-500">
                Or enter URL manually:
                <input
                  type="text"
                  className="w-full border rounded px-2 py-1 mt-1"
                  value={draft.heroImageUrl}
                  onChange={(e) => setDraft((d) => ({ ...d, heroImageUrl: e.target.value }))}
                  placeholder="https://..."
                />
              </div>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Meta title</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.seo?.metaTitle ?? ''}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    seo: { ...(d.seo ?? {}), metaTitle: e.target.value }
                  }))
                }
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Meta description</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.seo?.metaDescription ?? ''}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    seo: { ...(d.seo ?? {}), metaDescription: e.target.value }
                  }))
                }
              />
            </div>
          </div>
        </div>

        <div className="rounded border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-slate-800">
              Posts ({filteredPosts.length})
            </h2>
            {filteredPosts.length > 0 && (
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPosts.size === filteredPosts.length}
                  onChange={toggleSelectAll}
                  className="rounded"
                />
                <span>Select all</span>
              </label>
            )}
          </div>
          <div className="space-y-2">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                {searchQuery || statusFilter !== 'all'
                  ? 'No posts match your filters'
                  : 'No posts yet'}
              </div>
            ) : (
              filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className={`flex items-center gap-3 border rounded px-3 py-2 text-sm ${
                    selectedPosts.has(post.id) ? 'bg-blue-50 border-blue-300' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedPosts.has(post.id)}
                    onChange={() => toggleSelectPost(post.id)}
                    className="rounded"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800">{post.title}</div>
                    <div className="text-xs text-slate-500">
                      {post.status} · {post.category} ·{' '}
                      {new Date(post.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        post.status === 'published'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {post.status}
                    </span>
                    <button
                      className="text-xs text-red-600 hover:underline"
                      onClick={() => {
                        if (confirm(`Delete "${post.title}"?`)) {
                          setPosts((p) => p.filter((item) => item.id !== post.id));
                          toast.success('Post deleted');
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}


'use client';

import { useState, useMemo, useEffect } from 'react';
import { AdminShell } from '@/components/admin/admin-shell';
import { BlogDoc } from '@/types/content';
import { v4 as uuid } from 'uuid';
import toast from 'react-hot-toast';
import { convertHTMLToBlog } from '@/lib/html-parser';
import { ImageUploader } from '@/components/admin/image-uploader';
import { BlogPreviewModal } from '@/components/admin/blog-preview-modal';
import { YouTubeInput } from '@/components/admin/youtube-input';
import { saveBlogToFirestore, getAllBlogs, deleteBlogFromFirestore } from '@/lib/blogs';

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [selectedBlogs, setSelectedBlogs] = useState<Set<string>>(new Set());
  const [importMode, setImportMode] = useState<'manual' | 'html'>('manual');
  const [htmlCode, setHtmlCode] = useState('');
  const [previewBlog, setPreviewBlog] = useState<BlogDoc | null>(null);
  const [htmlImages, setHtmlImages] = useState<File[]>([]);
  const [draft, setDraft] = useState<Partial<BlogDoc>>({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    author: '',
    tags: [],
    status: 'draft'
  });

  // Load blogs from Firestore on mount
  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      setLoading(true);
      
      // Add timeout to prevent infinite loading
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), 10000)
      );
      
      const blogsPromise = getAllBlogs();
      const allBlogs = await Promise.race([blogsPromise, timeoutPromise]) as BlogDoc[];
      
      setBlogs(allBlogs);
      console.log(`Loaded ${allBlogs.length} blog(s) from Firestore`);
      if (allBlogs.length === 0) {
        console.log('No blogs found in Firestore. Create your first blog!');
      }
    } catch (error: any) {
      console.error('Error loading blogs:', error);
      const errorMessage = error?.message || 'Unknown error';
      console.error('Full error details:', error);
      
      // Show user-friendly error message
      if (errorMessage.includes('timeout')) {
        toast.error('Loading blogs timed out. Check your internet connection and Firestore configuration.');
      } else if (errorMessage.includes('permission') || errorMessage.includes('Missing or insufficient')) {
        toast.error('Permission denied. Check Firestore security rules.');
      } else {
        toast.error(`Failed to load blogs: ${errorMessage}`);
      }
      
      // Set empty array to show empty state instead of infinite loading
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter blogs based on search and status
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        searchQuery === '' ||
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus = statusFilter === 'all' || blog.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [blogs, searchQuery, statusFilter]);

  const handleHTMLImport = () => {
    if (!htmlCode.trim()) {
      toast.error('Please paste or upload HTML code');
      return;
    }

    try {
      const converted = convertHTMLToBlog(htmlCode);
      
      // Generate slug from title
      const slug = converted.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

      setDraft({
        title: converted.title,
        slug: slug,
        content: converted.content,
        excerpt: converted.excerpt,
        tags: converted.tags,
        htmlSource: htmlCode,
        status: 'draft'
      });

      setImportMode('manual');
      toast.success('HTML imported successfully! Review and save the blog.');
    } catch (error) {
      console.error('HTML import error:', error);
      toast.error('Failed to import HTML. Please check the format.');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'text/html' && !file.name.endsWith('.html')) {
      toast.error('Please upload an HTML file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setHtmlCode(content);
      toast.success('HTML file loaded. Click "Import HTML" to convert.');
    };
    reader.onerror = () => {
      toast.error('Failed to read file');
    };
    reader.readAsText(file);
  };

  const handleHTMLImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setHtmlImages(files);
    toast.success(`${files.length} image(s) selected. They will be uploaded when you import HTML.`);
  };

  const saveBlog = async () => {
    if (!draft.title || !draft.slug) {
      toast.error('Title and slug are required');
      return;
    }

    // Build blog object, only including defined fields
    const newBlog: BlogDoc = {
      id: uuid(),
      title: draft.title!,
      slug: draft.slug!,
      content: draft.content ?? '',
      tags: draft.tags ?? [],
      status: (draft.status as BlogDoc['status']) ?? 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Only add optional fields if they have values
    if (draft.excerpt) newBlog.excerpt = draft.excerpt;
    if (draft.author) newBlog.author = draft.author;
    if (draft.status === 'published') {
      newBlog.publishedAt = new Date().toISOString();
    }
    if (draft.seo) newBlog.seo = draft.seo;
    if (draft.featuredImageUrl) newBlog.featuredImageUrl = draft.featuredImageUrl;
    if (draft.videoUrl) newBlog.videoUrl = draft.videoUrl;
    if (draft.pdfUrl) newBlog.pdfUrl = draft.pdfUrl;
    if (draft.readTimeMinutes) newBlog.readTimeMinutes = draft.readTimeMinutes;
    if (draft.htmlSource) newBlog.htmlSource = draft.htmlSource;

    try {
      await saveBlogToFirestore(newBlog);
      setBlogs([newBlog, ...blogs]);
      setDraft({
        title: '',
        slug: '',
        content: '',
        excerpt: '',
        author: '',
        tags: [],
        status: 'draft'
      });
      setHtmlCode('');
      toast.success('Blog saved successfully');
    } catch (error) {
      console.error('Error saving blog:', error);
      toast.error('Failed to save blog');
    }
  };

  const handleBulkDelete = async () => {
    if (selectedBlogs.size === 0) {
      toast.error('No blogs selected');
      return;
    }
    if (!confirm(`Delete ${selectedBlogs.size} selected blog(s)?`)) return;
    
    try {
      await Promise.all(
        Array.from(selectedBlogs).map((id) => deleteBlogFromFirestore(id))
      );
      setBlogs((b) => b.filter((blog) => !selectedBlogs.has(blog.id)));
      setSelectedBlogs(new Set());
      toast.success(`${selectedBlogs.size} blog(s) deleted`);
    } catch (error) {
      console.error('Error deleting blogs:', error);
      toast.error('Failed to delete blogs');
    }
  };

  const handleBulkStatusChange = async (newStatus: 'draft' | 'published') => {
    if (selectedBlogs.size === 0) {
      toast.error('No blogs selected');
      return;
    }
    
    try {
      const updates = blogs
        .filter((blog) => selectedBlogs.has(blog.id))
        .map((blog) => ({
          ...blog,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          publishedAt: newStatus === 'published' ? new Date().toISOString() : blog.publishedAt
        }));
      
      await Promise.all(updates.map((blog) => saveBlogToFirestore(blog)));
      
      setBlogs((b) =>
        b.map((blog) =>
          selectedBlogs.has(blog.id)
            ? updates.find((u) => u.id === blog.id) || blog
            : blog
        )
      );
      setSelectedBlogs(new Set());
      toast.success(`${selectedBlogs.size} blog(s) updated`);
    } catch (error) {
      console.error('Error updating blogs:', error);
      toast.error('Failed to update blogs');
    }
  };

  const handleExport = () => {
    const dataToExport = filteredBlogs.map((blog) => ({
      title: blog.title,
      slug: blog.slug,
      status: blog.status,
      tags: blog.tags.join(', '),
      createdAt: blog.createdAt,
      updatedAt: blog.updatedAt
    }));

    const csv = [
      ['Title', 'Slug', 'Status', 'Tags', 'Created', 'Updated'],
      ...dataToExport.map((blog) => [
        blog.title,
        blog.slug,
        blog.status,
        blog.tags,
        blog.createdAt,
        blog.updatedAt
      ])
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `blogs-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Blogs exported successfully');
  };

  const toggleSelectBlog = (blogId: string) => {
    setSelectedBlogs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(blogId)) {
        newSet.delete(blogId);
      } else {
        newSet.add(blogId);
      }
      return newSet;
    });
  };

  const toggleSelectAll = () => {
    if (selectedBlogs.size === filteredBlogs.length) {
      setSelectedBlogs(new Set());
    } else {
      setSelectedBlogs(new Set(filteredBlogs.map((b) => b.id)));
    }
  };

  if (loading) {
    return (
      <AdminShell>
        <div className="flex flex-col items-center justify-center h-64 text-slate-600 space-y-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
          <p>Loading blogs...</p>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Blogs</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={loadBlogs}
              className="px-3 py-2 text-sm rounded border hover:bg-slate-50"
              title="Refresh blogs list"
            >
              🔄 Refresh
            </button>
            <button
              onClick={handleExport}
              className="px-3 py-2 text-sm rounded border hover:bg-slate-50"
            >
              Export CSV
            </button>
            <button
              onClick={saveBlog}
              className="px-3 py-2 text-sm rounded bg-brand-600 text-white"
            >
              Save Blog
            </button>
          </div>
        </div>

        {/* Import Mode Toggle */}
        <div className="rounded border bg-white p-4 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-medium text-slate-700">Create Mode:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setImportMode('manual')}
                className={`px-4 py-2 text-sm rounded transition-colors ${
                  importMode === 'manual'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Manual Entry
              </button>
              <button
                onClick={() => setImportMode('html')}
                className={`px-4 py-2 text-sm rounded transition-colors ${
                  importMode === 'html'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Import HTML
              </button>
            </div>
          </div>

          {importMode === 'html' ? (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Upload HTML File or Paste HTML Code
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="file"
                    accept=".html,text/html"
                    onChange={handleFileUpload}
                    className="text-sm"
                  />
                  <span className="text-xs text-slate-500 self-center">or</span>
                </div>
                <textarea
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  placeholder="Paste your HTML code here..."
                  className="w-full border rounded px-3 py-2 h-40 font-mono text-sm"
                />
                <div className="mt-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Upload Images (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleHTMLImageUpload}
                    className="text-sm"
                  />
                  {htmlImages.length > 0 && (
                    <p className="text-xs text-slate-500 mt-1">
                      {htmlImages.length} image(s) selected
                    </p>
                  )}
                </div>
                <button
                  onClick={handleHTMLImport}
                  className="mt-2 px-4 py-2 text-sm rounded bg-brand-600 text-white"
                >
                  Import HTML
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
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
                    placeholder="auto-generated-from-title"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-600">Excerpt</label>
                <textarea
                  className="w-full border rounded px-3 py-2 h-20"
                  value={draft.excerpt ?? ''}
                  onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))}
                  placeholder="Short description of the blog..."
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-600">Content (HTML)</label>
                <textarea
                  className="w-full border rounded px-3 py-2 h-48 font-mono text-sm"
                  value={draft.content ?? ''}
                  onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
                  placeholder="Enter HTML content..."
                />
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-slate-600">Author</label>
                  <input
                    className="w-full border rounded px-3 py-2"
                    value={draft.author ?? ''}
                    onChange={(e) => setDraft((d) => ({ ...d, author: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-600">Status</label>
                  <select
                    className="w-full border rounded px-3 py-2"
                    value={draft.status}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, status: e.target.value as BlogDoc['status'] }))
                    }
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-600">Tags (comma separated)</label>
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
              <div className="space-y-4">
                <ImageUploader
                  value={draft.featuredImageUrl}
                  onChange={(url) => setDraft((d) => ({ ...d, featuredImageUrl: url }))}
                  folder="blogs"
                  label="Featured Image"
                  accept="image"
                />
                {draft.featuredImageUrl && (
                  <div className="text-xs text-slate-500">
                    Or enter URL manually:
                    <input
                      type="text"
                      className="w-full border rounded px-2 py-1 mt-1"
                      value={draft.featuredImageUrl}
                      onChange={(e) => setDraft((d) => ({ ...d, featuredImageUrl: e.target.value }))}
                      placeholder="https://..."
                    />
                  </div>
                )}
                
                <YouTubeInput
                  value={draft.videoUrl}
                  onChange={(url) => setDraft((d) => ({ ...d, videoUrl: url }))}
                  label="YouTube Video (Optional)"
                />
                
                <ImageUploader
                  value={draft.pdfUrl}
                  onChange={(url) => setDraft((d) => ({ ...d, pdfUrl: url }))}
                  folder="blogs"
                  label="PDF Document (Optional)"
                  accept="pdf"
                />
                {draft.pdfUrl && (
                  <div className="text-xs text-slate-500">
                    Or enter URL manually:
                    <input
                      type="text"
                      className="w-full border rounded px-2 py-1 mt-1"
                      value={draft.pdfUrl}
                      onChange={(e) => setDraft((d) => ({ ...d, pdfUrl: e.target.value }))}
                      placeholder="https://..."
                    />
                  </div>
                )}
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-slate-600">Read Time (minutes)</label>
                  <input
                    type="number"
                    className="w-full border rounded px-3 py-2"
                    value={draft.readTimeMinutes ?? ''}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        readTimeMinutes: e.target.value ? parseInt(e.target.value) : undefined
                      }))
                    }
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-slate-600">Meta Title</label>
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
                  <label className="text-xs text-slate-600">Meta Description</label>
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
          )}
        </div>

        {/* Search and Filters */}
        <div className="rounded border bg-white p-4 shadow-sm">
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <input
                type="text"
                placeholder="Search blogs..."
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
        {selectedBlogs.size > 0 && (
          <div className="rounded border bg-blue-50 border-blue-200 p-3 flex items-center justify-between">
            <span className="text-sm text-blue-800">{selectedBlogs.size} blog(s) selected</span>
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
                onClick={() => setSelectedBlogs(new Set())}
                className="px-3 py-1 text-xs rounded border"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Blogs List */}
        <div className="rounded border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-slate-800">Blogs ({filteredBlogs.length})</h2>
            {filteredBlogs.length > 0 && (
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBlogs.size === filteredBlogs.length}
                  onChange={toggleSelectAll}
                  className="rounded"
                />
                <span>Select all</span>
              </label>
            )}
          </div>
          <div className="space-y-2">
            {filteredBlogs.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                {searchQuery || statusFilter !== 'all'
                  ? 'No blogs match your filters'
                  : 'No blogs yet'}
              </div>
            ) : (
              filteredBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className={`flex items-center gap-3 border rounded px-3 py-2 text-sm ${
                    selectedBlogs.has(blog.id) ? 'bg-blue-50 border-blue-300' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedBlogs.has(blog.id)}
                    onChange={() => toggleSelectBlog(blog.id)}
                    className="rounded"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800">{blog.title}</div>
                    <div className="text-xs text-slate-500">
                      {blog.status} · {blog.author || 'No author'} ·{' '}
                      {new Date(blog.createdAt).toLocaleDateString()}
                      {blog.htmlSource && ' · HTML Import'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        blog.status === 'published'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {blog.status}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        className="text-xs text-brand-600 hover:underline"
                        onClick={() => setPreviewBlog(blog)}
                      >
                        View
                      </button>
                      <button
                        className="text-xs text-red-600 hover:underline"
                        onClick={() => {
                          if (confirm(`Delete "${blog.title}"?`)) {
                            setBlogs((b) => b.filter((item) => item.id !== blog.id));
                            toast.success('Blog deleted');
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <BlogPreviewModal
        blog={previewBlog}
        isOpen={!!previewBlog}
        onClose={() => setPreviewBlog(null)}
      />
    </AdminShell>
  );
}

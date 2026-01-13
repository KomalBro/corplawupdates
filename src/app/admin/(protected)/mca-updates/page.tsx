'use client';

import { useState } from 'react';
import { AdminShell } from '@/components/admin/admin-shell';
import { demoMcaUpdates } from '@/lib/demo-data';
import { McaUpdateDoc } from '@/types/content';
import { v4 as uuid } from 'uuid';

export default function AdminMcaUpdatesPage() {
  const [items, setItems] = useState<McaUpdateDoc[]>(demoMcaUpdates);
  const [draft, setDraft] = useState<Partial<McaUpdateDoc>>({
    title: '',
    authority: 'MCA',
    summary: '',
    date: '',
    tags: []
  });

  const save = () => {
    if (!draft.title || !draft.date) return;
    const update: McaUpdateDoc = {
      id: uuid(),
      title: draft.title!,
      authority: draft.authority ?? 'MCA',
      notification_no: draft.notification_no,
      date: draft.date!,
      summary: draft.summary ?? '',
      fullText: draft.fullText,
      pdf_url: draft.pdf_url,
      tags: draft.tags ?? [],
      createdAt: new Date().toISOString(),
      pinned: draft.pinned ?? false
    };
    setItems([update, ...items]);
    setDraft({ title: '', authority: 'MCA', summary: '', date: '', tags: [] });
  };

  return (
    <AdminShell>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">MCA Updates</h1>
          <button
            onClick={save}
            className="px-3 py-2 text-sm rounded bg-brand-600 text-white"
          >
            Save update
          </button>
        </div>

        <div className="rounded border bg-white p-4 shadow-sm space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Circular title</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.title ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Authority</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.authority ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, authority: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Notification No.</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.notification_no ?? ''}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, notification_no: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Date</label>
              <input
                type="date"
                className="w-full border rounded px-3 py-2"
                value={draft.date ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={draft.pinned ?? false}
                onChange={(e) => setDraft((d) => ({ ...d, pinned: e.target.checked }))}
              />
              Pin this update
            </label>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-slate-600">Summary</label>
            <textarea
              className="w-full border rounded px-3 py-2 h-20"
              value={draft.summary ?? ''}
              onChange={(e) => setDraft((d) => ({ ...d, summary: e.target.value }))}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Full text</label>
              <textarea
                className="w-full border rounded px-3 py-2 h-20"
                value={draft.fullText ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, fullText: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">PDF URL (imgbb)</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.pdf_url ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, pdf_url: e.target.value }))}
                placeholder="https://i.ibb.co/..."
              />
              <p className="text-[11px] text-slate-500">
                Upload to imgbb with API key, paste the direct link here.
              </p>
            </div>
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

        <div className="rounded border bg-white p-4 shadow-sm">
          <h2 className="font-semibold text-slate-800 mb-3">Existing</h2>
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border rounded px-3 py-2 text-sm"
              >
                <div>
                  <div className="font-semibold text-slate-800">{item.title}</div>
                  <div className="text-xs text-slate-500">
                    {item.date} · {item.authority}
                  </div>
                </div>
                <button
                  className="text-xs text-red-600"
                  onClick={() =>
                    setItems((arr) => arr.filter((it) => it.id !== item.id))
                  }
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}


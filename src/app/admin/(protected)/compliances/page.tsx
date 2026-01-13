'use client';

import { useState } from 'react';
import { AdminShell } from '@/components/admin/admin-shell';
import { demoCompliances } from '@/lib/demo-data';
import { ComplianceDoc } from '@/types/content';
import { v4 as uuid } from 'uuid';

export default function AdminCompliancesPage() {
  const [items, setItems] = useState<ComplianceDoc[]>(demoCompliances);
  const [draft, setDraft] = useState<Partial<ComplianceDoc>>({
    title: '',
    due_date: '',
    entity_type: '',
    recurrence: 'monthly'
  });

  const save = () => {
    if (!draft.title || !draft.due_date) return;
    const newItem: ComplianceDoc = {
      id: uuid(),
      title: draft.title!,
      due_date: draft.due_date!,
      entity_type: draft.entity_type ?? '',
      section: draft.section,
      recurrence: draft.recurrence ?? 'monthly'
    };
    setItems([newItem, ...items]);
    setDraft({ title: '', due_date: '', entity_type: '', recurrence: 'monthly' });
  };

  return (
    <AdminShell>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Compliance Calendar</h1>
          <button
            onClick={save}
            className="px-3 py-2 text-sm rounded bg-brand-600 text-white"
          >
            Save compliance
          </button>
        </div>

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
              <label className="text-xs text-slate-600">Due date</label>
              <input
                type="date"
                className="w-full border rounded px-3 py-2"
                value={draft.due_date ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, due_date: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Entity type</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.entity_type ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, entity_type: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Section</label>
              <input
                className="w-full border rounded px-3 py-2"
                value={draft.section ?? ''}
                onChange={(e) => setDraft((d) => ({ ...d, section: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-600">Recurrence</label>
              <select
                className="w-full border rounded px-3 py-2"
                value={draft.recurrence}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    recurrence: e.target.value as ComplianceDoc['recurrence']
                  }))
                }
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="one-time">One-time</option>
              </select>
            </div>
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
                    {item.due_date} · {item.entity_type}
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


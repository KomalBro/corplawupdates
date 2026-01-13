'use client';

import { useState } from 'react';
import { AdminShell } from '@/components/admin/admin-shell';
import toast from 'react-hot-toast';

interface SiteSettings {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  maintenanceMode: boolean;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'CorpLawUpdates',
    siteDescription: 'Corporate Law & MCA Intelligence',
    contactEmail: '',
    defaultMetaTitle: 'CorpLawUpdates - Corporate Law & MCA Updates',
    defaultMetaDescription:
      'CorpLawUpdates provides latest MCA updates, corporate law articles, compliance guides, and ROC filing calendars.',
    maintenanceMode: false
  });

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      // TODO: Save to Firestore
      // const db = getFirestoreDb();
      // await setDoc(doc(db, 'settings', 'site'), settings);
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Settings</h1>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 text-sm rounded bg-brand-600 text-white disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

        <div className="space-y-6">
          {/* General Settings */}
          <div className="rounded border bg-white shadow-sm p-5 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">General Settings</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Site Description
                </label>
                <textarea
                  value={settings.siteDescription}
                  onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                  className="w-full border rounded px-3 py-2 h-20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  placeholder="contact@example.com"
                />
              </div>
            </div>
          </div>

          {/* SEO Settings */}
          <div className="rounded border bg-white shadow-sm p-5 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">SEO Settings</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Default Meta Title
                </label>
                <input
                  type="text"
                  value={settings.defaultMetaTitle}
                  onChange={(e) => setSettings({ ...settings, defaultMetaTitle: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  maxLength={60}
                />
                <p className="text-xs text-slate-500 mt-1">
                  {settings.defaultMetaTitle.length}/60 characters
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Default Meta Description
                </label>
                <textarea
                  value={settings.defaultMetaDescription}
                  onChange={(e) =>
                    setSettings({ ...settings, defaultMetaDescription: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2 h-24"
                  maxLength={160}
                />
                <p className="text-xs text-slate-500 mt-1">
                  {settings.defaultMetaDescription.length}/160 characters
                </p>
              </div>
            </div>
          </div>

          {/* Maintenance Mode */}
          <div className="rounded border bg-white shadow-sm p-5 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">Maintenance</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700">Maintenance Mode</p>
                <p className="text-xs text-slate-500">
                  Enable to show maintenance page to visitors
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) =>
                    setSettings({ ...settings, maintenanceMode: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="rounded border border-red-200 bg-red-50 shadow-sm p-5 space-y-4">
            <h2 className="text-lg font-semibold text-red-800">Danger Zone</h2>
            <div className="space-y-2">
              <button className="px-4 py-2 text-sm rounded bg-red-600 text-white hover:bg-red-700">
                Clear All Cache
              </button>
              <p className="text-xs text-red-700">
                This will clear all cached data. Use with caution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

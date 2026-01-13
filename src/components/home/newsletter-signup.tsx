'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      // TODO: Integrate with email service (e.g., Mailchimp, ConvertKit)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Successfully subscribed to newsletter!');
      setEmail('');
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-lg border bg-gradient-to-br from-brand-50 to-blue-50 p-6 shadow-sm">
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-slate-900 mb-1">📧 Newsletter</h3>
          <p className="text-sm text-slate-600">
            Get weekly updates on MCA circulars and compliance changes.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 text-sm font-medium text-white bg-brand-600 rounded-md hover:bg-brand-700 disabled:opacity-60 transition-colors"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
        <p className="text-xs text-slate-500">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}

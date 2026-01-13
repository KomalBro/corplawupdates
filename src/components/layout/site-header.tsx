'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SiteSearchMini } from '@/components/search/site-search-mini';

const navLinks = [
  { href: '/mca-updates', label: 'MCA Updates', icon: '📢' },
  { href: '/articles', label: 'Articles & Guides', icon: '📝' },
  { href: '/blogs', label: 'Blogs', icon: '📰' },
  { href: '/company-formation', label: 'Company Formation', icon: '🏢' },
  { href: '/compliance-calendar', label: 'Compliance Calendar', icon: '📅' },
  { href: '/about', label: 'About', icon: 'ℹ️' }
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="h-10 w-10 rounded-lg bg-gradient-to-br from-brand-600 to-brand-700 text-white flex items-center justify-center text-sm font-bold shadow-md group-hover:shadow-lg transition-shadow">
              CL
            </span>
            <div>
              <div className="font-bold text-lg leading-tight text-slate-900">
                CorpLawUpdates
              </div>
              <div className="text-xs text-slate-500">
                Corporate Law & MCA Intelligence
              </div>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {navLinks.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-medium'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <SiteSearchMini />
            </div>
            <Link
              href="/admin"
              className="hidden md:block text-xs border px-3 py-1.5 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Admin
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4 space-y-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md block ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md block text-slate-600 hover:bg-slate-50 border-t mt-2 pt-2"
            >
              <span>🔐</span>
              <span>Admin</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}


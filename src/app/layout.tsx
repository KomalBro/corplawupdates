import type { Metadata } from 'next';
import './globals.css';
import { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { BackToTop } from '@/components/shared/back-to-top';
import { ReadingProgress } from '@/components/shared/reading-progress';

export const metadata: Metadata = {
  title: {
    default: 'CorpLawUpdates - Corporate Law & MCA Updates',
    template: '%s | CorpLawUpdates'
  },
  description:
    'CorpLawUpdates provides latest MCA updates, corporate law articles, compliance guides, and ROC filing calendars for professionals and businesses in India.',
  metadataBase: new URL('https://www.corplawupdates.in'),
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    type: 'website',
    siteName: 'CorpLawUpdates'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <ReadingProgress />
        <SiteHeader />
        <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}


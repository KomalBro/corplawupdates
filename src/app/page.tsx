import { LatestMcaUpdates } from '@/components/home/latest-mca-updates';
import { RecentArticles } from '@/components/home/recent-articles';
import { ImportantCirculars } from '@/components/home/important-circulars';
import { GlobalSearchBar } from '@/components/search/global-search-bar';
import { CategoryNavigation } from '@/components/home/category-navigation';
import { NewsletterSignup } from '@/components/home/newsletter-signup';
import { QuickStats } from '@/components/home/quick-stats';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
            Stay Compliant with
            <span className="block text-brand-600">Corporate Law Updates</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Latest MCA updates, corporate law insights, and compliance guides for
            professionals, company secretaries, and businesses.
          </p>
        </div>
        <GlobalSearchBar />
        <CategoryNavigation />
        <QuickStats />
      </section>

      {/* Main Content Grid */}
      <section className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <LatestMcaUpdates />
          <RecentArticles />
        </div>
        <div className="space-y-6">
          <ImportantCirculars />
          <NewsletterSignup />
        </div>
      </section>
    </div>
  );
}


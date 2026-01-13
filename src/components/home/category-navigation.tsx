import Link from 'next/link';

const categories = [
  { href: '/company-formation', label: 'Company Formation', icon: '🏢' },
  { href: '/articles?category=roc-compliances', label: 'ROC Compliances', icon: '📋' },
  { href: '/articles?category=annual-filings', label: 'Annual Filings', icon: '📅' },
  { href: '/articles?category=amendments', label: 'Amendments', icon: '📝' },
  { href: '/articles?category=case-laws', label: 'Case Laws', icon: '⚖️' }
];

export function CategoryNavigation() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {categories.map((cat) => (
        <Link
          key={cat.href}
          href={cat.href}
          className="group flex items-center gap-2 px-4 py-2 text-sm rounded-full border bg-white hover:bg-brand-50 hover:border-brand-300 transition-all shadow-sm hover:shadow-md"
        >
          <span className="text-lg">{cat.icon}</span>
          <span className="font-medium text-slate-700 group-hover:text-brand-700 transition-colors">
            {cat.label}
          </span>
        </Link>
      ))}
    </div>
  );
}


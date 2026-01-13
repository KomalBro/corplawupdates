import Link from 'next/link';
import { demoMcaUpdates } from '@/lib/demo-data';

export function ImportantCirculars() {
  const important = demoMcaUpdates.filter((u) => u.pinned);
  if (!important.length) return null;
  return (
    <div className="rounded border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Important Circulars</h3>
        <Link href="/mca-updates" className="text-sm text-brand-600">
          All updates
        </Link>
      </div>
      <ul className="space-y-3">
        {important.map((item) => (
          <li key={item.id}>
            <div className="text-sm font-medium text-slate-900">
              {item.title}
            </div>
            <div className="text-xs text-slate-500">{item.date}</div>
            {item.pdf_url ? (
              <Link
                href={item.pdf_url}
                className="text-xs text-brand-600 hover:underline"
              >
                View PDF
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}


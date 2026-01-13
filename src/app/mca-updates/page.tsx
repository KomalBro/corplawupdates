import { demoMcaUpdates } from '@/lib/demo-data';

const ministries = ['MCA', 'SEBI', 'RBI'];
const acts = ['Companies Act', 'LLP Act', 'SEBI Regulations'];

export default function McaUpdatesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">MCA Updates</h1>
        <p className="text-slate-600">
          Circulars, notifications, and clarifications from MCA and allied
          regulators.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded border bg-white p-4 shadow-sm space-y-3">
          <h3 className="font-semibold text-slate-900">Filter</h3>
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Ministry</label>
            <select className="w-full border rounded px-3 py-2 text-sm">
              <option>All</option>
              {ministries.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Act</label>
            <select className="w-full border rounded px-3 py-2 text-sm">
              <option>All</option>
              {acts.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Date</label>
            <input
              type="date"
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          {demoMcaUpdates.map((item) => (
            <article
              key={item.id}
              className="rounded border bg-white p-5 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                {item.pinned ? (
                  <span className="text-xs px-2 py-1 rounded bg-amber-100 text-amber-800">
                    Pinned
                  </span>
                ) : null}
              </div>
              <div className="text-xs text-slate-500 flex gap-4">
                <span>{item.date}</span>
                <span>{item.authority}</span>
                {item.notification_no ? (
                  <span>Ref: {item.notification_no}</span>
                ) : null}
              </div>
              <p className="text-sm text-slate-700">{item.summary}</p>
              <div className="flex gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {item.pdf_url ? (
                <a
                  href={item.pdf_url}
                  className="text-sm text-brand-600 hover:underline"
                >
                  View PDF
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}


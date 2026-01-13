import { demoCompliances } from '@/lib/demo-data';

export default function ComplianceCalendarPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Compliance Calendar</h1>
        <p className="text-slate-600">
          Track monthly and annual due dates. Filter by entity and recurrence.
        </p>
      </div>

      <div className="overflow-x-auto rounded border bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Compliance</th>
              <th className="px-4 py-3 text-left font-semibold">Due date</th>
              <th className="px-4 py-3 text-left font-semibold">Entity</th>
              <th className="px-4 py-3 text-left font-semibold">Recurrence</th>
            </tr>
          </thead>
          <tbody>
            {demoCompliances.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="px-4 py-3">{item.title}</td>
                <td className="px-4 py-3">{item.due_date}</td>
                <td className="px-4 py-3">{item.entity_type}</td>
                <td className="px-4 py-3 capitalize">
                  {item.recurrence ?? 'one-time'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


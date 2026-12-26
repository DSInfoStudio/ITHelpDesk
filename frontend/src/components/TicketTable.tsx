import type { TicketSummary } from '../types';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

interface Props {
  tickets: TicketSummary[];
  loading?: boolean;
}

export default function TicketTable({ tickets, loading }: Props) {
  if (loading) {
    return <div className="p-10 text-center text-slate-400">Loading tickets…</div>;
  }
  if (tickets.length === 0) {
    return (
      <div className="p-10 text-center text-slate-400">
        <div className="text-4xl">📭</div>
        <p className="mt-2">No tickets found yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Ticket ID</th>
            <th className="px-4 py-3">Employee</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Priority</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tickets.map(t => (
            <tr key={t.id} className="hover:bg-slate-50/60">
              <td className="px-4 py-4 font-semibold text-slate-900">#{t.id}</td>
              <td className="px-4 py-4 text-slate-700">{t.full_name}</td>
              <td className="px-4 py-4 text-slate-600">{t.category}</td>
              <td className="px-4 py-4"><PriorityBadge priority={t.priority} /></td>
              <td className="px-4 py-4"><StatusBadge status={t.status} /></td>
              <td className="px-4 py-4 text-slate-500">
                {new Date(t.updated_at).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
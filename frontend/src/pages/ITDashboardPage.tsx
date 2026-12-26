import { useEffect, useState } from 'react';
import { ticketsApi } from '../services/api';
import type { Ticket, TicketStatus, Stats } from '../types';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import TicketDetailModal from '../components/TicketDetailModal';

const statuses: TicketStatus[] = ['Open', 'In Progress', 'Resolved'];

export default function ITDashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, open: 0, in_progress: 0, resolved: 0 });
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Ticket | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [list, s] = await Promise.all([
        ticketsApi.listForIt(filter),
        ticketsApi.stats(),
      ]);
      setTickets(list);
      setStats(s);
    } catch {
      setError('Could not load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [filter]);

  const changeStatus = async (id: number, status: TicketStatus) => {
    try {
      const updated = await ticketsApi.updateStatus(id, status);
      setTickets(prev => prev.map(t => t.id === id ? updated : t));
      ticketsApi.stats().then(setStats);
    } catch {
      alert('Failed to update status.');
    }
  };

  const statCard = (label: string, value: number, icon: string, color: string) => (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-5 py-4">
      <span className="text-2xl">{icon}</span>
      <div>
        <div className={`text-2xl font-bold ${color}`}>{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-slate-900">🛠️ IT Team Dashboard</h2>
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          >
            <option value="all">All statuses</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button
            onClick={load}
            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium hover:bg-slate-200"
          >↻ Refresh</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statCard('Total', stats.total, '🎫', 'text-slate-900')}
        {statCard('Open', stats.open, '📂', 'text-orange-600')}
        {statCard('In Progress', stats.in_progress, '⏳', 'text-blue-600')}
        {statCard('Resolved', stats.resolved, '✅', 'text-green-600')}
      </div>

      {error && <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Employee</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Update</th>
              <th className="px-4 py-3">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && (
              <tr><td colSpan={7} className="p-10 text-center text-slate-400">Loading…</td></tr>
            )}
            {!loading && tickets.length === 0 && (
              <tr><td colSpan={7} className="p-10 text-center text-slate-400">No tickets match the filter.</td></tr>
            )}
            {!loading && tickets.map(t => (
              <tr key={t.id} className="hover:bg-slate-50/60">
                <td className="px-4 py-4 font-semibold">#{t.id}</td>
                <td className="px-4 py-4">
                  <div className="font-medium text-slate-800">{t.full_name}</div>
                  <div className="text-xs text-slate-500">{t.department}</div>
                </td>
                <td className="px-4 py-4 text-slate-600">{t.category}</td>
                <td className="px-4 py-4"><PriorityBadge priority={t.priority} /></td>
                <td className="px-4 py-4"><StatusBadge status={t.status} /></td>
                <td className="px-4 py-4">
                  <select
                    value={t.status}
                    onChange={e => changeStatus(t.id, e.target.value as TicketStatus)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium"
                  >
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-4">
                  <button
                    onClick={() => setSelected(t)}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium hover:bg-slate-200"
                  >👁 View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TicketDetailModal ticket={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
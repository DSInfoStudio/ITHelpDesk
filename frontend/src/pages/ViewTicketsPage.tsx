import { useEffect, useState } from 'react';
import { ticketsApi } from '../services/api';
import type { TicketSummary } from '../types';
import TicketTable from '../components/TicketTable';

export default function ViewTicketsPage() {
  const [tickets, setTickets] = useState<TicketSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    ticketsApi.listPublic()
      .then(setTickets)
      .catch(() => setError('Could not load tickets.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-slate-900">📋 All Ticket Statuses</h2>
        <button
          onClick={load}
          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
        >
          ↻ Refresh
        </button>
      </div>
      {error && <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      <TicketTable tickets={tickets} loading={loading} />
    </div>
  );
}
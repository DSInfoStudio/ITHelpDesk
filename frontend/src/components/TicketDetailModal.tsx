import type { Ticket } from '../types';
import { FILE_BASE } from '../services/api';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

interface Props {
  ticket: Ticket | null;
  onClose: () => void;
}

export default function TicketDetailModal({ ticket, onClose }: Props) {
  if (!ticket) return null;

  const row = (label: string, value: React.ReactNode) => (
    <div className="flex gap-3 border-b border-slate-100 py-2 text-sm">
      <span className="w-32 shrink-0 font-semibold text-slate-500">{label}</span>
      <span className="text-slate-800">{value}</span>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">Ticket #{ticket.id}</h3>
          <button onClick={onClose} className="text-2xl leading-none text-slate-400 hover:text-slate-700">×</button>
        </div>

        {row('Employee', `${ticket.full_name} (${ticket.department})`)}
        {row('Email', ticket.email)}
        {row('Phone', ticket.phone)}
        {row('Device', ticket.device_details)}
        {row('Location', ticket.location)}
        {row('Category', ticket.category)}
        {row('Priority', <PriorityBadge priority={ticket.priority} />)}
        {row('Status', <StatusBadge status={ticket.status} />)}
        {row('Description', <span className="whitespace-pre-wrap">{ticket.description}</span>)}
        {ticket.attachment_path && row('Attachment',
          <a
            href={`${FILE_BASE}${ticket.attachment_path}`}
            target="_blank" rel="noreferrer"
            className="text-brand-500 underline"
          >
            {ticket.attachment_name || 'Download'}
          </a>
        )}
        {row('Created', new Date(ticket.created_at).toLocaleString())}
        {row('Updated', new Date(ticket.updated_at).toLocaleString())}
      </div>
    </div>
  );
}
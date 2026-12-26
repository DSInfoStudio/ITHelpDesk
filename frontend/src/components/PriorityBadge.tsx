import type { TicketPriority } from '../types';

const styles: Record<TicketPriority, string> = {
  'High':   'text-red-600',
  'Medium': 'text-amber-600',
  'Low':    'text-emerald-600',
};

export default function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return <span className={`font-semibold ${styles[priority]}`}>{priority}</span>;
}
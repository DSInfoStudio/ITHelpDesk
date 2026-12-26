import { useState, FormEvent } from 'react';
import { ticketsApi } from '../services/api';
import type { TicketCategory, TicketPriority } from '../types';

const categories: TicketCategory[] = [
  'Laptop / Hardware', 'Wi-Fi / Network', 'Software Access', 'Email / Account', 'Other',
];
const priorities: TicketPriority[] = ['Low', 'Medium', 'High'];

const initial = {
  full_name: '', email: '', department: '', phone: '',
  device_details: '', location: '', category: '' as TicketCategory | '',
  priority: 'Medium' as TicketPriority, description: '',
};

export default function TicketForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState(initial);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof typeof initial, v: string) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.category) return setError('Please select a category.');

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append('attachment', file);

    try {
      setLoading(true);
      await ticketsApi.create(fd);
      setForm(initial);
      setFile(null);
      onSuccess();
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Failed to submit ticket.');
    } finally {
      setLoading(false);
    }
  };

  const field = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10';
  const label = 'text-xs font-semibold uppercase tracking-wide text-slate-500';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={label}>Full name</label>
          <input required className={field} placeholder="e.g. Sarah Chen"
            value={form.full_name} onChange={e => set('full_name', e.target.value)} />
        </div>
        <div>
          <label className={label}>Work email</label>
          <input required type="email" className={field} placeholder="sarah.chen@company.com"
            value={form.email} onChange={e => set('email', e.target.value)} />
        </div>
        <div>
          <label className={label}>Department</label>
          <input required className={field} placeholder="e.g. Marketing"
            value={form.department} onChange={e => set('department', e.target.value)} />
        </div>
        <div>
          <label className={label}>Phone number</label>
          <input required className={field} placeholder="+1 555 123 4567"
            value={form.phone} onChange={e => set('phone', e.target.value)} />
        </div>
        <div>
          <label className={label}>Device details</label>
          <input required className={field} placeholder="e.g. Dell XPS 15, Windows 11"
            value={form.device_details} onChange={e => set('device_details', e.target.value)} />
        </div>
        <div>
          <label className={label}>Location</label>
          <input required className={field} placeholder="e.g. Floor 3, Desk 12"
            value={form.location} onChange={e => set('location', e.target.value)} />
        </div>
        <div>
          <label className={label}>Issue category</label>
          <select required className={field}
            value={form.category} onChange={e => set('category', e.target.value)}>
            <option value="" disabled>Select category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label}>Priority</label>
          <select className={field}
            value={form.priority} onChange={e => set('priority', e.target.value)}>
            {priorities.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={label}>Issue description</label>
        <textarea required rows={4} className={field} placeholder="Describe the issue in detail…"
          value={form.description} onChange={e => set('description', e.target.value)} />
      </div>

      <div>
        <label className={label}>Attachment (optional)</label>
        <input
          type="file"
          accept="image/*,.pdf,.doc,.docx,.txt"
          onChange={e => setFile(e.target.files?.[0] || null)}
          className="mt-1 block w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-500 file:px-4 file:py-2 file:text-white"
        />
        <p className="mt-1 text-xs text-slate-400">Max 5 MB · images, PDF, DOC, TXT</p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 disabled:opacity-60"
      >
        {loading ? 'Submitting…' : '🚀 Submit ticket'}
      </button>
    </form>
  );
}
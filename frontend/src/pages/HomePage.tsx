import { Link } from 'react-router-dom';

const cards = [
  {
    to: '/create',
    icon: '➕',
    title: 'Submit a Request',
    desc: 'Report a laptop, Wi-Fi, software or other IT issue.',
    accent: 'from-brand-500 to-brand-700',
  },
  {
    to: '/tickets',
    icon: '📋',
    title: 'View Ticket Status',
    desc: 'All employees can see current ticket statuses.',
    accent: 'from-indigo-500 to-indigo-700',
  },
  {
    to: '/it',
    icon: '🛠️',
    title: 'IT Dashboard',
    desc: 'Manage tickets, update statuses and track requests.',
    accent: 'from-slate-700 to-slate-900',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-brand-50 to-white p-8 text-center md:p-12">
        <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Need IT help? We’ve got you.</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Submit a support request for laptops, Wi-Fi, software access and more.
          No sign-in required — just enter your details and we’ll take it from there.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {cards.map(c => (
          <Link
            key={c.to}
            to={c.to}
            className={`group rounded-2xl bg-gradient-to-br ${c.accent} p-6 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl`}
          >
            <div className="text-4xl">{c.icon}</div>
            <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-white/80">{c.desc}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
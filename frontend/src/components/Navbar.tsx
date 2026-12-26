import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/',          label: 'Home',           icon: '🏠' },
  { to: '/create',    label: 'New Ticket',     icon: '➕' },
  { to: '/tickets',   label: 'Ticket Status',  icon: '📋' },
  { to: '/it',        label: 'IT Dashboard',   icon: '🛠️' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
      <Link to="/" className="flex items-center gap-2">
        <span className="text-3xl">🎧</span>
        <h1 className="text-2xl font-bold text-slate-900">IT Helpdesk</h1>
      </Link>
      <nav className="flex flex-wrap gap-2">
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
              pathname === l.to
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                : 'bg-white text-slate-600 hover:bg-brand-50 hover:text-slate-900'
            }`}
          >
            <span>{l.icon}</span>{l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
import { useState } from 'react';
import TicketForm from '../components/TicketForm';

export default function CreateTicketPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">✏️ Submit a support request</h2>

      {submitted ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
          <div className="text-5xl">✅</div>
          <h3 className="mt-3 text-xl font-semibold text-green-800">Ticket submitted!</h3>
          <p className="mt-1 text-green-700">Our IT team will get back to you shortly.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 rounded-full bg-brand-500 px-6 py-2 font-medium text-white hover:bg-brand-600"
          >
            Submit another ticket
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <TicketForm onSuccess={() => setSubmitted(true)} />
        </div>
      )}
    </div>
  );
}
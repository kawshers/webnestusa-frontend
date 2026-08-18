'use client';

import { useState } from 'react';
import { Loader2, CheckCircle2, ArrowRight } from 'lucide-react';

const SERVICES = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'E-commerce Solutions',
  'Digital Marketing',
  'Other',
];

const BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $50k', '$50k+'];

const initialForm = {
  name: '',
  email: '',
  service: '',
  budget: '',
  message: '',
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) {
    errors.email = 'Enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.service) errors.service = 'Select a service.';
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Tell us a bit more (10+ characters).';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setStatus('loading');
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${base}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-pad border-t border-white/5">
      <div className="grid lg:grid-cols-5 gap-14">
        <div className="lg:col-span-2">
          <span className="eyebrow">Start a project</span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-tight">
            Tell us what you're building.
          </h2>
          <p className="mt-4 text-mist">
            Share a few details and we'll reply within one business day with next
            steps — no automated sales sequence, just a real answer from the team.
          </p>
          <div className="mt-8 space-y-3 text-sm text-mist">
            <p>hello@webnestusa.com</p>
            <p>Mon–Fri, 9am–6pm ET</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 card p-7 sm:p-9 space-y-5">
          {status === 'success' ? (
            <div className="flex flex-col items-center text-center py-10">
              <CheckCircle2 className="text-cyan-400" size={40} />
              <p className="mt-4 font-display font-semibold text-lg">Message sent.</p>
              <p className="mt-2 text-sm text-mist">
                Thanks — a confirmation is on its way to your inbox. We'll follow up shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="btn-secondary mt-6"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-mist mb-2">Name</label>
                  <input
                    value={form.name}
                    onChange={update('name')}
                    className="w-full rounded-lg bg-base-900 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                    placeholder="Jordan Lee"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-mono text-mist mb-2">Email</label>
                  <input
                    value={form.email}
                    onChange={update('email')}
                    className="w-full rounded-lg bg-base-900 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                    placeholder="jordan@company.com"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-mist mb-2">Service needed</label>
                  <select
                    value={form.service}
                    onChange={update('service')}
                    className="w-full rounded-lg bg-base-900 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.service && <p className="mt-1.5 text-xs text-red-400">{errors.service}</p>}
                </div>
                <div>
                  <label className="block text-xs font-mono text-mist mb-2">Budget range</label>
                  <select
                    value={form.budget}
                    onChange={update('budget')}
                    className="w-full rounded-lg bg-base-900 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                  >
                    <option value="">Select a range</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-mist mb-2">Project details</label>
                <textarea
                  value={form.message}
                  onChange={update('message')}
                  rows={4}
                  className="w-full rounded-lg bg-base-900 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                  placeholder="What are you trying to build, and what does success look like?"
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-auto">
                {status === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send message <ArrowRight size={16} />
                  </>
                )}
              </button>

              {status === 'error' && (
                <p className="text-sm text-red-400">
                  Something went wrong sending your message. Please try again or email us directly.
                </p>
              )}
            </>
          )}
        </form>
      </div>
    </section>
  );
}

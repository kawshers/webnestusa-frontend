'use client';

import { useState } from 'react';
import { Github, Linkedin, Twitter, Instagram, ArrowRight } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Company',
    links: ['About', 'Portfolio', 'Careers', 'Contact'],
  },
  {
    title: 'Services',
    links: ['Web Development', 'Mobile Apps', 'UI/UX Design', 'E-commerce'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Case Studies', 'Privacy Policy', 'Terms of Service'],
  },
];

const SOCIALS = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="about" className="border-t border-white/5 bg-base-950">
      <div className="section-pad grid lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-12">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
            Webnest<span className="text-cyan-400">usa</span>
          </a>
          <p className="mt-4 text-sm text-mist max-w-xs">
            A digital agency designing and engineering web, mobile, and e-commerce
            products for growing companies.
          </p>

          <form onSubmit={handleSubscribe} className="mt-6 max-w-xs">
            <label className="block text-xs font-mono text-mist mb-2">
              Get occasional build notes
            </label>
            {subscribed ? (
              <p className="text-sm text-cyan-400">Subscribed — thanks for joining.</p>
            ) : (
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 rounded-lg bg-base-900 border border-white/10 px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="shrink-0 rounded-lg bg-cyan-400 text-base-950 px-3.5 py-2.5 hover:bg-cyan-300 transition-colors"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </form>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="font-display font-semibold text-sm">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-mist hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="section-pad !py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-mist">
          © {new Date().getFullYear()} Webnestusa. All rights reserved.
        </p>
        <div className="flex gap-4">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-mist hover:text-cyan-400 transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

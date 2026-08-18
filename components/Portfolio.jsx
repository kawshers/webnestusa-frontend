'use client';

import { useEffect, useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

const FILTERS = ['All', 'Web', 'Mobile', 'E-commerce', 'Branding'];

const FALLBACK_PROJECTS = [
  {
    _id: '1',
    title: 'Northline Logistics Platform',
    category: 'Web',
    description:
      'A real-time freight-tracking dashboard replacing three legacy spreadsheets with one live system.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    techStack: ['Next.js', 'Node.js', 'MongoDB'],
    liveLink: '#',
  },
  {
    _id: '2',
    title: 'Havenly Skincare Storefront',
    category: 'E-commerce',
    description:
      'Headless storefront rebuild that cut checkout time by 40% and lifted mobile conversion.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
    techStack: ['Shopify Hydrogen', 'Tailwind'],
    liveLink: '#',
  },
  {
    _id: '3',
    title: 'Fieldwork Crew App',
    category: 'Mobile',
    description:
      'Offline-first mobile app helping field crews log job data with zero signal.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&auto=format&fit=crop',
    techStack: ['React Native', 'Express'],
    liveLink: '#',
  },
  {
    _id: '4',
    title: 'Cursive Studio Identity',
    category: 'Branding',
    description:
      'Full brand system and site for a boutique design studio — identity, type, and motion.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop',
    techStack: ['Figma', 'Webflow'],
    liveLink: '#',
  },
  {
    _id: '5',
    title: 'Ledgerline Fintech Dashboard',
    category: 'Web',
    description:
      'A compliance-ready analytics dashboard for a Series B fintech, built for daily use by non-technical staff.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    liveLink: '#',
  },
  {
    _id: '6',
    title: 'Marlow Market App',
    category: 'Mobile',
    description:
      'Local-marketplace app connecting neighborhood vendors with same-day delivery.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop',
    techStack: ['Flutter', 'Firebase'],
    liveLink: '#',
  },
];

export default function Portfolio() {
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_URL;
    if (!base) return;
    fetch(`${base}/api/projects`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        if (Array.isArray(data) && data.length) setProjects(data);
      })
      .catch(() => {
        // keep fallback projects if the API isn't reachable
      });
  }, []);

  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="section-pad border-t border-white/5">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="max-w-xl">
          <span className="eyebrow">Selected work</span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-tight">
            Recent builds and case studies.
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wide border transition-colors ${
                filter === f
                  ? 'bg-cyan-400 text-base-950 border-cyan-400'
                  : 'border-white/10 text-mist hover:border-white/25 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((p) => (
          <button
            key={p._id}
            onClick={() => setActive(p)}
            className="card group text-left overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <div className="aspect-[4/3] overflow-hidden bg-base-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <span className="text-xs font-mono text-cyan-400">{p.category}</span>
              <h3 className="mt-2 font-display font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-mist line-clamp-2">{p.description}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="card max-w-xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-base-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-7 relative">
              <button
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute top-5 right-5 text-mist hover:text-white"
              >
                <X size={20} />
              </button>
              <span className="text-xs font-mono text-cyan-400">{active.category}</span>
              <h3 className="mt-2 font-display font-bold text-xl">{active.title}</h3>
              <p className="mt-3 text-sm text-mist leading-relaxed">{active.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {active.techStack?.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {active.liveLink && (
                <a
                  href={active.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary mt-6"
                >
                  Visit live site <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { Star, ShieldCheck, Clock, Users } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'Webnestusa rebuilt our checkout flow in six weeks and conversion went up almost immediately. They communicate like an internal team, not a vendor.',
    name: 'Rachel Ibarra',
    role: 'VP Product, Havenly Skincare',
  },
  {
    quote:
      'We came in with a rough idea and left with a working platform our ops team actually enjoys using. That almost never happens.',
    name: 'Devon Marsh',
    role: 'COO, Northline Logistics',
  },
  {
    quote:
      'Their design and engineering teams work in lockstep — no handoff delays, no lost context. Our app shipped two weeks early.',
    name: 'Priya Anand',
    role: 'Founder, Marlow Market',
  },
];

const BADGES = [
  { icon: ShieldCheck, label: 'NDA & IP protected' },
  { icon: Clock, label: 'Avg. 6–10 week delivery' },
  { icon: Users, label: 'Dedicated project team' },
];

export default function Testimonials() {
  return (
    <section className="section-pad border-t border-white/5 bg-base-800/30">
      <div className="max-w-2xl">
        <span className="eyebrow">Client feedback</span>
        <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-tight">
          Teams that shipped with us.
        </h2>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="card p-7 flex flex-col">
            <div className="flex gap-0.5 text-cyan-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-5 text-sm text-white/90 leading-relaxed flex-1">“{t.quote}”</p>
            <div className="mt-6 pt-5 border-t border-white/5">
              <p className="font-display font-semibold text-sm">{t.name}</p>
              <p className="text-xs text-mist mt-0.5">{t.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/5 pt-10">
        {BADGES.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2.5 text-sm text-mist">
            <Icon size={17} className="text-cyan-400" />
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}

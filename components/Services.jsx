import { Code2, Smartphone, Palette, ShoppingCart, LineChart, ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Fast, scalable websites and web apps built on modern frameworks — from marketing sites to complex platforms.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform apps for iOS and Android that feel fast and stay easy to maintain.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Research-driven design systems and interfaces that make your product intuitive from the first click.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Solutions',
    desc: 'Custom storefronts and integrations that turn browsers into buyers, built on Shopify, WooCommerce, or headless stacks.',
  },
  {
    icon: LineChart,
    title: 'Digital Marketing',
    desc: 'SEO, paid campaigns, and analytics that connect your product to the customers actually looking for it.',
  },
];

export default function Services() {
  return (
    <section id="services" className="section-pad border-t border-white/5">
      <div className="max-w-2xl">
        <span className="eyebrow">What we do</span>
        <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-tight">
          Every discipline your product needs.
        </h2>
        <p className="mt-4 text-mist">
          One team, five disciplines. We plug in wherever your project needs us — from a single
          feature to the entire build.
        </p>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="card group p-7 hover:border-cyan-400/30 transition-colors"
          >
            <div className="w-11 h-11 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/15 transition-colors">
              <Icon size={20} />
            </div>
            <h3 className="mt-6 font-display font-semibold text-lg">{title}</h3>
            <p className="mt-2 text-sm text-mist leading-relaxed">{desc}</p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-1 text-sm text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Discuss this <ArrowUpRight size={14} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

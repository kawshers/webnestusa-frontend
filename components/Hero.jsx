'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

const PIPELINE = [
  { cmd: 'webnest discover --client', out: 'mapped goals, users, and success metrics' },
  { cmd: 'webnest design --system', out: 'design system + prototypes approved' },
  { cmd: 'webnest build --stack next,node,mongo', out: 'application built & tested' },
  { cmd: 'webnest ship --production', out: 'live at your-domain.com ✓' },
];

function BuildTerminal() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [doneLines, setDoneLines] = useState([]);

  useEffect(() => {
    if (lineIndex >= PIPELINE.length) return;
    const current = PIPELINE[lineIndex].cmd;

    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 32);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDoneLines((d) => [...d, PIPELINE[lineIndex]]);
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 550);
    return () => clearTimeout(t);
  }, [charIndex, lineIndex]);

  const typing = lineIndex < PIPELINE.length ? PIPELINE[lineIndex].cmd.slice(0, charIndex) : null;

  return (
    <div className="card w-full max-w-md p-0 overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex items-center gap-1.5 text-xs text-mist font-mono">
          <Terminal size={12} /> build.sh
        </span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-6 min-h-[220px]">
        {doneLines.map((line, i) => (
          <div key={i} className="mb-2">
            <p className="text-white">
              <span className="text-cyan-400">$</span> {line.cmd}
            </p>
            <p className="text-mist pl-4">↳ {line.out}</p>
          </div>
        ))}
        {typing !== null && (
          <p className="text-white">
            <span className="text-cyan-400">$</span> {typing}
            <span className="inline-block w-2 h-4 bg-cyan-400 ml-0.5 animate-blink align-middle" />
          </p>
        )}
        {lineIndex >= PIPELINE.length && (
          <p className="text-cyan-400 mt-1">✓ project delivered</p>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative section-pad !pt-40 md:!pt-48 grid lg:grid-cols-2 gap-14 items-center bg-glow-cyan"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
        aria-hidden
      />

      <div className="relative animate-fade-up">
        <span className="eyebrow">Digital Agency · Web &amp; Software</span>
        <h1 className="mt-5 font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight">
          We build the software your business runs on.
        </h1>
        <p className="mt-6 text-mist text-base sm:text-lg max-w-lg">
          Webnestusa designs and engineers websites, apps, and digital products for
          companies that need to move fast without breaking things. Strategy, design,
          and code — under one roof.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="btn-primary">
            Get a Quote <ArrowRight size={16} />
          </a>
          <a href="#portfolio" className="btn-secondary">
            View Our Work
          </a>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm">
          <div>
            <p className="font-display font-bold text-2xl text-white">120+</p>
            <p className="text-mist">Projects shipped</p>
          </div>
          <div>
            <p className="font-display font-bold text-2xl text-white">98%</p>
            <p className="text-mist">Client retention</p>
          </div>
          <div>
            <p className="font-display font-bold text-2xl text-white">4.9/5</p>
            <p className="text-mist">Average rating</p>
          </div>
        </div>
      </div>

      <div className="relative flex justify-center lg:justify-end">
        <BuildTerminal />
      </div>
    </section>
  );
}

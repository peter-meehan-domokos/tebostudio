import type { JSX } from 'react';
import Link from 'next/link';

export function SwitchplayFeature(): JSX.Element {
  return (
    <section className="py-20 px-6 bg-[#1B2A49]">
      <div className="max-w-7xl mx-auto">

        {/* Eyebrow label */}
        <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold text-[#39A6A3] uppercase tracking-widest mb-8">
          Featured Project
        </p>

        <div className="flex flex-col lg:grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Left column: text content — 2/5 */}
          <div className="lg:col-span-2 flex flex-col">
            <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl md:text-6xl text-white mb-4 leading-tight">
              Switchplay
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] font-medium text-lg text-[#39A6A3] mb-8 leading-snug">
              Connecting performance data with human action in development systems.
            </p>

            <div className="mb-6 border-l-2 border-[#39A6A3]/40 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Problem
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                In complex environments, progress is shaped by both data and human judgement. Yet people must often navigate competing priorities, uncertainty, and information overload while trying to stay focused on what matters most.
              </p>
            </div>

            <div className="mb-10 border-l-2 border-[#FFB84D]/40 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Approach
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                Switchplay explores how progression systems can balance objective evidence with human experience. Structured decks, layered cards, and human-centred visualisations help people focus on meaningful signals without reducing development to scores and dashboards.
              </p>
            </div>

            <Link
              href="/switchplay"
              className="inline-block self-start bg-[#FFB84D] hover:bg-[#f5ab3d] text-[#1B2A49] font-[family-name:var(--font-montserrat)] font-semibold px-8 py-4 rounded-lg transition-colors text-base"
            >
              Explore Switchplay →
            </Link>
            <p className="font-[family-name:var(--font-roboto)] text-xs text-white/40 mt-4 leading-relaxed">
              See how relationships between data, action, and people can be made clear and usable.
            </p>
          </div>

          {/* Right column: visual — 3/5 */}
          <Link
            href="/switchplay"
            className="lg:col-span-3 block group w-full"
            aria-label="Explore the Switchplay project"
          >
            <div className="relative w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#243556] via-[#1e3a5f] to-[#0f2a40] aspect-video flex items-center justify-center shadow-2xl ring-1 ring-white/10 group-hover:ring-[#39A6A3]/50 transition-all duration-300">
              {/* Inner decorative grid suggesting a data/systems UI */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(#39A6A3 1px, transparent 1px), linear-gradient(90deg, #39A6A3 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}>
              </div>
              {/* Placeholder label */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-[#39A6A3]/50 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#39A6A3]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                  </svg>
                </div>
                <p className="font-[family-name:var(--font-montserrat)] text-sm text-white/30 tracking-wide">
                  Project visual / video
                </p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#39A6A3]/0 group-hover:bg-[#39A6A3]/5 transition-colors duration-300" />
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}

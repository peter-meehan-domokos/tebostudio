import type { JSX } from 'react';
import Link from 'next/link';

export function PerfectSquareFeature(): JSX.Element {
  return (
    <section className="py-20 px-6 bg-[#F9F9F9]">
      <div className="max-w-7xl mx-auto">

        {/* Eyebrow label */}
        <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold text-[#39A6A3] uppercase tracking-widest mb-8">
          Featured Project
        </p>

        <div className="flex flex-col-reverse lg:grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Left column: visual — 3/5 (reversed on desktop so visual leads left) */}
          <Link
            href="/projects/perfectsquare"
            className="lg:col-span-3 block group w-full"
            aria-label="Explore the Perfect Square project"
          >
            <div className="relative w-full rounded-xl overflow-hidden aspect-video shadow-lg ring-1 ring-[#1B2A49]/10 group-hover:ring-[#39A6A3]/40 transition-all duration-300 bg-white">
              {/* Dot-grid background suggesting multivariate space */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(circle, #39A6A3 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              {/* Simulated cluster nodes — purely decorative SVG */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 800 450"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                {/* Faint connecting lines between cluster centres */}
                <line x1="200" y1="180" x2="380" y2="240" stroke="#39A6A3" strokeWidth="1" strokeOpacity="0.25" />
                <line x1="380" y1="240" x2="560" y2="160" stroke="#39A6A3" strokeWidth="1" strokeOpacity="0.25" />
                <line x1="380" y1="240" x2="480" y2="340" stroke="#FFB84D" strokeWidth="1" strokeOpacity="0.2" />
                <line x1="200" y1="180" x2="130" y2="300" stroke="#39A6A3" strokeWidth="1" strokeOpacity="0.2" />
                <line x1="560" y1="160" x2="650" y2="280" stroke="#FFB84D" strokeWidth="1" strokeOpacity="0.18" />
                {/* Cluster A — teal */}
                <circle cx="200" cy="180" r="52" fill="#39A6A3" fillOpacity="0.15" />
                <circle cx="200" cy="180" r="32" fill="#39A6A3" fillOpacity="0.25" />
                <circle cx="200" cy="180" r="10" fill="#39A6A3" fillOpacity="0.6" />
                <circle cx="175" cy="155" r="5" fill="#39A6A3" fillOpacity="0.45" />
                <circle cx="225" cy="160" r="4" fill="#39A6A3" fillOpacity="0.45" />
                <circle cx="185" cy="205" r="4" fill="#39A6A3" fillOpacity="0.45" />
                <circle cx="218" cy="198" r="3.5" fill="#39A6A3" fillOpacity="0.4" />
                {/* Cluster B — amber */}
                <circle cx="380" cy="240" r="60" fill="#FFB84D" fillOpacity="0.12" />
                <circle cx="380" cy="240" r="36" fill="#FFB84D" fillOpacity="0.18" />
                <circle cx="380" cy="240" r="12" fill="#FFB84D" fillOpacity="0.5" />
                <circle cx="350" cy="215" r="5.5" fill="#FFB84D" fillOpacity="0.4" />
                <circle cx="408" cy="222" r="5" fill="#FFB84D" fillOpacity="0.4" />
                <circle cx="360" cy="265" r="4.5" fill="#FFB84D" fillOpacity="0.35" />
                <circle cx="402" cy="260" r="4" fill="#FFB84D" fillOpacity="0.33" />
                <circle cx="390" cy="200" r="3.5" fill="#FFB84D" fillOpacity="0.3" />
                {/* Cluster C — teal, top right */}
                <circle cx="560" cy="160" r="48" fill="#39A6A3" fillOpacity="0.14" />
                <circle cx="560" cy="160" r="28" fill="#39A6A3" fillOpacity="0.22" />
                <circle cx="560" cy="160" r="9" fill="#39A6A3" fillOpacity="0.6" />
                <circle cx="540" cy="140" r="4.5" fill="#39A6A3" fillOpacity="0.42" />
                <circle cx="582" cy="148" r="4" fill="#39A6A3" fillOpacity="0.4" />
                <circle cx="548" cy="178" r="3.5" fill="#39A6A3" fillOpacity="0.38" />
                {/* Cluster D — amber, bottom */}
                <circle cx="480" cy="340" r="44" fill="#FFB84D" fillOpacity="0.12" />
                <circle cx="480" cy="340" r="26" fill="#FFB84D" fillOpacity="0.18" />
                <circle cx="480" cy="340" r="9" fill="#FFB84D" fillOpacity="0.5" />
                <circle cx="458" cy="320" r="4" fill="#FFB84D" fillOpacity="0.35" />
                <circle cx="502" cy="324" r="3.5" fill="#FFB84D" fillOpacity="0.33" />
                {/* Outlier nodes */}
                <circle cx="130" cy="300" r="5" fill="#39A6A3" fillOpacity="0.35" />
                <circle cx="650" cy="280" r="5" fill="#FFB84D" fillOpacity="0.3" />
                <circle cx="90" cy="130" r="3" fill="white" fillOpacity="0.15" />
                <circle cx="700" cy="100" r="3" fill="white" fillOpacity="0.15" />
              </svg>

              {/* Placeholder label */}
              <div className="relative z-10 flex flex-col items-center justify-center gap-3 w-full h-full">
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

          {/* Right column: text content — 2/5 */}
          <div className="lg:col-span-2 flex flex-col">
            <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl md:text-6xl text-[#1B2A49] mb-4 leading-tight">
              Perfect Square
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] font-medium text-lg text-[#39A6A3] mb-8 leading-snug">
              Visualising multivariate data to reveal structure in complex systems.
            </p>

            <div className="mb-6 border-l-2 border-[#1B2A49]/20 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-[#1B2A49]/40 mb-2">
                The Problem
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-[#333333]/80 leading-relaxed">
                Complex datasets with many variables are difficult to interpret using traditional approaches.
                Relationships across dimensions exist but are hard to see clearly.
              </p>
            </div>

            <div className="mb-10 border-l-2 border-[#FFB84D]/50 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-[#1B2A49]/40 mb-2">
                The Approach
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-[#333333]/80 leading-relaxed">
                Perfect Square transforms high-dimensional data into structured visual systems using
                force-directed networks and semantic zooming. It reveals how patterns and grouping
                emerge across multiple variables.
              </p>
            </div>

            <Link
              href="/projects/perfectsquare"
              className="inline-block self-start bg-[#1B2A49] hover:bg-[#243556] text-white font-[family-name:var(--font-montserrat)] font-semibold px-8 py-4 rounded-lg transition-colors text-base"
            >
              Explore Perfect Square →
            </Link>
            <p className="font-[family-name:var(--font-roboto)] text-xs text-[#333333]/50 mt-4 leading-relaxed">
              See how multivariate relationships can be made visible through structure, grouping, and zoom.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

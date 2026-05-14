import type { JSX } from 'react';
import Link from 'next/link';

export function DataVisualisationAuditFeature(): JSX.Element {
  return (
    <section className="py-20 px-6 bg-[#1B2A49]">
      <div className="max-w-7xl mx-auto">

        {/* Eyebrow label */}
        <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold text-[#39A6A3] uppercase tracking-widest mb-8">
          Service Offering
        </p>

        <div className="flex flex-col lg:grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Left column: visual — 3/5 */}
          <Link
            href="/data-visualisation/services/audit"
            className="lg:col-span-3 block group w-full"
            aria-label="Explore data visualisation audit services"
          >
            <div className="relative w-full rounded-xl overflow-hidden aspect-video shadow-lg ring-1 ring-white/10 group-hover:ring-[#39A6A3]/40 transition-all duration-300 bg-gradient-to-br from-[#243556] via-[#1e3a5f] to-[#0f2a40] p-8 flex flex-col gap-4">
              
              {/* Diagnostic dashboard cards layout */}
              <div className="grid grid-cols-2 gap-3 mb-2">
                {/* Card 1 - Clarity */}
                <div className="bg-[#1e3a5f]/40 rounded-lg border border-white/10 p-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-white/70 uppercase">Clarity</p>
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#39A6A3]/20 text-[#39A6A3] text-xs font-bold">✓</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-4/5 bg-[#39A6A3]/50 rounded-full" />
                  </div>
                </div>

                {/* Card 2 - Hierarchy */}
                <div className="bg-[#1e3a5f]/40 rounded-lg border border-white/10 p-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-white/70 uppercase">Hierarchy</p>
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FFB84D]/20 text-[#FFB84D] text-xs font-bold">!</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-3/5 bg-[#FFB84D]/50 rounded-full" />
                  </div>
                </div>

                {/* Card 3 - Colour */}
                <div className="bg-[#1e3a5f]/40 rounded-lg border border-white/10 p-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-white/70 uppercase">Colour</p>
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FF6F61]/20 text-[#FF6F61] text-xs font-bold">✕</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-1/5 bg-[#FF6F61]/50 rounded-full" />
                  </div>
                </div>

                {/* Card 4 - Interpretation */}
                <div className="bg-[#1e3a5f]/40 rounded-lg border border-white/10 p-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-white/70 uppercase">Interp.</p>
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#39A6A3]/20 text-[#39A6A3] text-xs font-bold">✓</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-3/5 bg-[#39A6A3]/50 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Tags/issues section */}
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/10">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#39A6A3]/10 text-[#39A6A3]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39A6A3]" />
                  5 Quick wins
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#FFB84D]/10 text-[#FFB84D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFB84D]" />
                  3 Medium
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#FF6F61]/10 text-[#FF6F61]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6F61]" />
                  2 Structural
                </span>
              </div>

              {/* Placeholder indicator */}
              <div className="absolute top-1/2 right-6 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full border-2 border-white/15 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white/25"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#39A6A3]/0 group-hover:bg-[#39A6A3]/3 transition-colors duration-300 rounded-xl" />
            </div>
          </Link>

          {/* Right column: text content — 2/5 */}
          <div className="lg:col-span-2 flex flex-col">
            <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl md:text-6xl text-white mb-4 leading-tight">
              Data Visualisation Audit
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] font-medium text-lg text-[#39A6A3] mb-8 leading-snug">
              Improve clarity, structure, and impact in your data visualisations.
            </p>

            <div className="mb-6 border-l-2 border-white/20 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Problem
              </p>
                <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                Many teams create data visualisations without a clear way to evaluate clarity or effectiveness — leading to confusion, low impact, and missed insight.
              </p>
            </div>

            <div className="mb-10 border-l-2 border-[#FFB84D]/50 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Approach
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                I review your existing visualisations using a structured framework, highlighting what’s working, where clarity can improve, and what to prioritise next — from quick wins to deeper changes.
              </p>
            </div>

            <p className="font-[family-name:var(--font-roboto)] text-sm text-white/55 mb-3 leading-relaxed">
              Simple to get started — a short call and a few screenshots is enough.
            </p>

            <Link
              href="/data-visualisation/services/audit"
              className="inline-block self-start bg-[#FFB84D] hover:bg-[#f5ab3d] text-[#1B2A49] font-[family-name:var(--font-montserrat)] font-semibold px-8 py-4 rounded-lg transition-colors text-base"
            >
              Review sample audit →
            </Link>
            <p className="font-[family-name:var(--font-roboto)] text-xs text-white/40 mt-4 leading-relaxed">
              See how clarity and impact can be improved through structured, practical feedback.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

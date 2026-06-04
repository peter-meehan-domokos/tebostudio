import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function DataVisualisationAuditFeature(): JSX.Element {
  return (
    <section className="relative isolate overflow-hidden bg-[#101a2b] px-6 py-24 md:py-32">
      <div
        className="absolute inset-0 -z-10 opacity-90"
        style={{
          background:
            'radial-gradient(circle at 28% 48%, rgba(57, 166, 163, 0.09), transparent 34%), radial-gradient(circle at 72% 22%, rgba(255, 184, 77, 0.05), transparent 26%), linear-gradient(135deg, #101a2b 0%, #0d1728 52%, #0a1320 100%)',
        }}
      />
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
            <div className="relative min-h-[560px] overflow-visible rounded-xl bg-[#0d1728]/72 shadow-[0_38px_104px_rgba(0,0,0,0.34)] ring-1 ring-white/10 transition-all duration-300 group-hover:ring-[#39A6A3]/35">
              <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_48%_54%,rgba(57,166,163,0.08),transparent_42%)]" />

              <div className="relative z-10 flex min-h-[560px] items-center justify-center p-6 pt-12 sm:p-10 sm:pt-14">
                <div className="relative mt-6 w-[min(96%,558px)] rotate-[-1deg]">
                  <div className="absolute -inset-10 -z-10 rounded-[2.5rem] bg-[#39A6A3]/9 blur-3xl" />
                  <Image
                    src="/tebostudio/images/audit-card.png"
                    alt="Expanded data visualisation audit recommendation card"
                    width={558}
                    height={670}
                    className="h-auto w-full rounded-[1.25rem] shadow-[0_34px_82px_rgba(0,0,0,0.4)] ring-1 ring-white/20"
                    sizes="(min-width: 1024px) 558px, 96vw"
                  />
                </div>
              </div>
            </div>
          </Link>

          {/* Right column: text content — 2/5 */}
          <div className="lg:col-span-2 flex max-w-md flex-col">
            <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl md:text-6xl text-white mb-4 leading-tight">
              Data Visualisation Audit
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] font-medium text-lg text-[#39A6A3] mb-8 leading-snug">
              Find where understanding breaks down, then prioritise what to fix first.
            </p>

            <div className="mb-8 border-l-2 border-white/20 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Problem
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                Data visualisations are often treated as UI components, when in reality they are
                specialised cognitive tools. The data may be present, but important relationships,
                hierarchy, and interpretation can still be difficult to see.
              </p>
            </div>

            <div className="mb-12 border-l-2 border-[#FFB84D]/50 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Approach
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                I review visualisations through a structured data visualisation lens, identifying
                where understanding breaks down and separating quick improvements from deeper
                structural issues.
              </p>
            </div>

            <p className="font-[family-name:var(--font-roboto)] text-sm text-white/55 mb-6 leading-relaxed">
              Clear findings, effort and impact signals, and practical recommendations your team can
              use immediately.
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

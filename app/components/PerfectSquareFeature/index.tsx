import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function PerfectSquareFeature(): JSX.Element {
  return (
    <section className="relative isolate overflow-hidden bg-[#07111f] px-6 py-24 md:py-32">
      <div
        className="absolute inset-0 -z-10 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 22% 18%, rgba(57, 166, 163, 0.14), transparent 28%), radial-gradient(circle at 74% 46%, rgba(68, 114, 171, 0.22), transparent 34%), linear-gradient(135deg, #07111f 0%, #081423 52%, #050b14 100%)',
        }}
      />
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
            <div className="relative w-full overflow-hidden rounded-xl bg-[#081423] shadow-[0_36px_100px_rgba(0,0,0,0.36)] ring-1 ring-white/10 transition-all duration-300 group-hover:ring-[#39A6A3]/45">
              <div className="absolute -inset-x-16 -inset-y-10 bg-[radial-gradient(circle_at_58%_48%,rgba(57,166,163,0.18),transparent_38%)]" />
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src="/tebostudio/images/perfect-square.png"
                  alt="Perfect Square landscape visualisation field"
                  fill
                  className="object-cover object-center opacity-90 mix-blend-screen [filter:invert(1)_hue-rotate(180deg)_brightness(1.18)_contrast(1.08)]"
                  sizes="(min-width: 1024px) 768px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07111f]/18 via-transparent to-[#07111f]/20" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#07111f]/14 via-transparent to-[#07111f]/22" />
              </div>
            </div>
          </Link>

          {/* Right column: text content — 2/5 */}
          <div className="lg:col-span-2 flex flex-col">
            <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl md:text-6xl text-white mb-4 leading-tight">
              Perfect Square
            </h2>
            <p className="font-[family-name:var(--font-montserrat)] font-medium text-lg text-[#39A6A3] mb-8 leading-snug">
              Visualising multivariate data to reveal structure in complex systems.
            </p>

            <div className="mb-6 border-l-2 border-[#39A6A3]/35 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Problem
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                Complex datasets with many variables are difficult to interpret using traditional
                approaches. Important relationships exist across dimensions, but traditional views
                rarely reveal them.
              </p>
            </div>

            <div className="mb-10 border-l-2 border-[#FFB84D]/50 pl-4">
              <p className="font-[family-name:var(--font-montserrat)] font-semibold text-xs uppercase tracking-widest text-white/40 mb-2">
                The Approach
              </p>
              <p className="font-[family-name:var(--font-roboto)] text-sm text-white/70 leading-relaxed">
                Perfect Square transforms high-dimensional data into structured visual systems using
                force-directed networks and semantic zooming. It reveals how patterns and grouping
                emerge across multiple variables.
              </p>
            </div>

            <Link
              href="/projects/perfectsquare"
              className="inline-block self-start bg-[#FFB84D] hover:bg-[#f5ab3d] text-[#1B2A49] font-[family-name:var(--font-montserrat)] font-semibold px-8 py-4 rounded-lg transition-colors text-base"
            >
              Explore Perfect Square →
            </Link>
            <p className="font-[family-name:var(--font-roboto)] text-xs text-white/40 mt-4 leading-relaxed">
              See how multivariate relationships can be made visible through structure, grouping, and zoom.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

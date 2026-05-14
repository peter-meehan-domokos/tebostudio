import type { JSX } from 'react';
import Link from 'next/link';

import { AuditDashboard } from './AuditDashboard';

export default function DataVisualisationAudit(): JSX.Element {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      <main className="max-w-7xl mx-auto px-6 py-20">
        <Link
          href="/data-visualisation/services"
          className="inline-block font-[family-name:var(--font-roboto)] text-[#39A6A3] hover:text-[#329d9a] mb-8"
        >
          ← Back to Data Visualisation Services
        </Link>

        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl text-[#1B2A49] mb-6">
          Data Visualisation Audit
        </h1>

        <p className="font-[family-name:var(--font-roboto)] text-lg text-[#333333] max-w-3xl mb-8 leading-relaxed">
          A practical, structured review of your current visualisations to improve clarity, usefulness,
          and decision-making confidence.
        </p>

        <section className="bg-white border border-[#E8E8E8] rounded-2xl p-6 md:p-8 mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <Link
              href="/contact"
              className="inline-block bg-[#FFB84D] hover:bg-[#f5ab3d] text-[#1B2A49] font-[family-name:var(--font-montserrat)] font-semibold px-8 py-4 rounded-lg transition-colors text-base text-center md:text-left"
            >
              Book an audit →
            </Link>
            <Link
              href="/contact"
              className="font-[family-name:var(--font-roboto)] text-sm text-[#39A6A3] hover:text-[#329d9a]"
            >
              or start with a quick chat
            </Link>
          </div>
        </section>
        <p className="font-[family-name:var(--font-roboto)] text-lg text-[#333333] max-w-4xl mb-8 leading-relaxed">
          Here is a sample review so you know what to expect - click 'View solutions' on the cards in the 'Even better if' section to see more.
        </p>

        <AuditDashboard />

        <section className="mt-14 bg-white border border-[#E8E8E8] rounded-2xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-3xl text-[#1B2A49] mb-6">
            How it works
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-[family-name:var(--font-montserrat)] font-semibold text-xl text-[#1B2A49] mb-3">
                Simple to get started
              </h3>
              <ul className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed space-y-2 list-disc pl-5">
                <li>A short call (20-30 minutes), or</li>
                <li>A brief written overview of your product</li>
                <li>A set of screenshots or screen recordings</li>
              </ul>
              <p className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed mt-4">
                That&apos;s enough to produce a meaningful audit.
              </p>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-montserrat)] font-semibold text-xl text-[#1B2A49] mb-3">
                Go deeper if needed
              </h3>
              <ul className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed space-y-2 list-disc pl-5">
                <li>Provide access to your product</li>
                <li>Share data or user context</li>
                <li>Walk through key workflows</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-10 bg-white border border-[#E8E8E8] rounded-2xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-3xl text-[#1B2A49] mb-4">
            What you&apos;ll receive
          </h2>
          <ul className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed space-y-2 list-disc pl-5">
            <li>A tailored set of visualisation principles based on best practice</li>
            <li>Clear examples of what works well in your product</li>
            <li>Targeted recommendations for what could be even better</li>
            <li>Prioritised action points balancing impact and effort</li>
          </ul>
        </section>

        <section className="mt-10 bg-white border border-[#E8E8E8] rounded-2xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-3xl text-[#1B2A49] mb-4">
            A constructive, not critical process
          </h2>
          <p className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed mb-4">
            This is not about pointing out mistakes.
          </p>
          <p className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed mb-2">
            It&apos;s about:
          </p>
          <ul className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed space-y-2 list-disc pl-5">
            <li>recognising strong practice</li>
            <li>making improvements clear and achievable</li>
            <li>helping your team build better visualisations going forward</li>
          </ul>
        </section>

        <section className="mt-10 bg-white border border-[#E8E8E8] rounded-2xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-montserrat)] font-bold text-3xl text-[#1B2A49] mb-4">
            Built-in learning for your team
          </h2>
          <p className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed mb-2">
            The audit is also designed to leave your team with:
          </p>
          <ul className="font-[family-name:var(--font-roboto)] text-[#333333] text-base leading-relaxed space-y-2 list-disc pl-5">
            <li>a reusable framework for evaluating visualisations</li>
            <li>a clearer understanding of why certain approaches work</li>
            <li>practical examples drawn from your own product</li>
          </ul>
        </section>

        <section className="mt-12 bg-[#1B2A49] rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <Link
              href="/contact"
              className="inline-block bg-[#FFB84D] hover:bg-[#f5ab3d] text-[#1B2A49] font-[family-name:var(--font-montserrat)] font-semibold px-8 py-4 rounded-lg transition-colors text-base text-center md:text-left"
            >
              Book an audit →
            </Link>
            <Link
              href="/contact"
              className="font-[family-name:var(--font-roboto)] text-sm text-white/80 hover:text-white"
            >
              or start with a quick review by sending screenshots
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

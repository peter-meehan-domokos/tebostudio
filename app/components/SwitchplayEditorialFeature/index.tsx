import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const tags = [
  'Mobile product design',
  'Data visualisation',
  'Interaction system',
  'Human-in-the-loop UX',
];

export function SwitchplayEditorialFeature(): JSX.Element {
  return (
    <section className="relative isolate overflow-hidden bg-[#F4EFE7] px-6 py-24 md:py-32 lg:py-40">
      <div
        className="absolute inset-0 -z-10 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 78% 42%, rgba(146, 168, 184, 0.28), transparent 30%), radial-gradient(circle at 12% 18%, rgba(255, 184, 77, 0.16), transparent 26%), linear-gradient(135deg, #fbf8f1 0%, #f2ece3 52%, #e9e8e3 100%)',
        }}
      />
      <div className="absolute left-0 top-0 -z-10 h-40 w-full bg-gradient-to-b from-white/55 to-transparent" />

      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,1fr)] lg:items-center lg:gap-24">
        <div className="max-w-xl">
          <p className="mb-6 font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#7B796F]">
            Featured system
          </p>
          <h2 className="mb-6 font-[family-name:var(--font-montserrat)] text-5xl font-bold leading-tight text-[#1B2A49] md:text-6xl">
            Switchplay
          </h2>
          <p className="mb-5 font-[family-name:var(--font-roboto)] text-lg leading-relaxed text-[#2E3544] md:text-xl">
            A mobile-first progression system exploring how young people can track growth without
            turning personal development into punishment.
          </p>
          <p className="mb-8 font-[family-name:var(--font-roboto)] text-base leading-relaxed text-[#4D5360] md:text-lg">
            The interface uses layered cards, soft spatial depth, and force-field style
            visualisations to show continuity even when performance drops. The design asks a
            simple question: what if low data did not have to feel like failure?
          </p>

          <div className="mb-10 flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/58 px-3.5 py-2 font-[family-name:var(--font-roboto)] text-xs font-medium text-[#4D5360] shadow-[0_1px_0_rgba(27,42,73,0.06)] ring-1 ring-[#1B2A49]/8 backdrop-blur"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href="/switchplay"
            className="inline-block rounded-lg bg-[#1B2A49] px-7 py-4 font-[family-name:var(--font-montserrat)] text-base font-semibold text-white shadow-[0_18px_40px_rgba(27,42,73,0.18)] transition-colors hover:bg-[#243556]"
          >
            View project
          </Link>
        </div>

        <div className="relative mx-auto flex min-h-[580px] w-full max-w-[580px] items-center justify-center sm:min-h-[700px] lg:max-w-none">
          <div className="relative aspect-[726/1510] w-[min(82vw,430px)] lg:translate-x-6">
            <div className="absolute -inset-x-20 inset-y-10 -z-10 rounded-full bg-[#8CA4B4]/20 blur-3xl" />
            <div className="absolute -inset-x-16 bottom-0 top-32 -z-10 rounded-[4rem] bg-[#FFB84D]/8 blur-3xl" />
            <div className="absolute -left-[26%] bottom-[10%] -z-10 h-72 w-72 rounded-full bg-white/34 blur-2xl" />

            <Image
              src="/tebostudio/images/switchplay-forcefield.png"
              alt="Switchplay stacked progression card interface"
              width={726}
              height={1510}
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_34px_72px_rgba(27,42,73,0.28)]"
              sizes="(min-width: 1024px) 430px, 82vw"
              priority
            />

            <div className="absolute -left-[10%] top-[60%] z-20 aspect-[7/10] w-[37%] rotate-[-2deg] overflow-hidden rounded-[1.35rem] bg-[#1B2A49]/72 shadow-[0_14px_30px_rgba(27,42,73,0.14)] ring-1 ring-white/12 sm:-left-[18%] sm:top-[58%] sm:w-[39%] lg:-left-[40%] lg:top-[51%] lg:w-[43%]">
              <Image
                src="/tebostudio/images/switchplay-deck.png"
                alt="Switchplay single-card force-field detail"
                fill
                className="object-cover object-center opacity-90"
                sizes="(min-width: 1024px) 180px, 32vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

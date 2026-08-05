import Image from "next/image";

interface ProjectSectionProps {
  heading: string;
  text: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  imageFirstOnDesktop?: boolean;
  imageTreatment: "phone" | "wide" | "signal" | "deck";
}

function PhoneFrame({ image }: { image: ProjectSectionProps["image"] }) {
  return (
    <div className="mx-auto w-full max-w-[360px] rounded-[2rem] bg-[#1B2A49] p-2 shadow-[0_32px_90px_rgba(27,42,73,0.22)] ring-1 ring-[#1B2A49]/10">
      <div className="overflow-hidden rounded-[1.55rem] bg-[#F9F9F9]">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-auto w-full"
          sizes="(min-width: 1024px) 360px, 82vw"
        />
      </div>
    </div>
  );
}

function ProjectImage({
  image,
  treatment,
}: {
  image: ProjectSectionProps["image"];
  treatment: ProjectSectionProps["imageTreatment"];
}) {
  if (treatment === "phone") {
    return <PhoneFrame image={image} />;
  }

  if (treatment === "signal") {
    return (
      <div className="relative mx-auto w-full max-w-[620px] overflow-hidden rounded-2xl bg-[#101a2b] shadow-[0_34px_96px_rgba(27,42,73,0.2)] ring-1 ring-[#1B2A49]/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(57,166,163,0.16),transparent_58%)]" />
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="relative h-auto w-full"
          sizes="(min-width: 1024px) 620px, 92vw"
        />
      </div>
    );
  }

  if (treatment === "wide") {
    return (
      <div className="relative mx-auto w-full max-w-[700px] overflow-hidden rounded-2xl bg-[#ECE8DF] shadow-[0_34px_96px_rgba(27,42,73,0.16)] ring-1 ring-[#1B2A49]/10">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-auto w-full"
          sizes="(min-width: 1024px) 700px, 92vw"
        />
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[430px] overflow-hidden rounded-[2rem] bg-[#F4EFE7] shadow-[0_34px_88px_rgba(27,42,73,0.16)] ring-1 ring-[#1B2A49]/10">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/60 to-transparent" />
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="relative -mb-12 h-auto w-full translate-y-8"
        sizes="(min-width: 1024px) 430px, 84vw"
      />
    </div>
  );
}

function ProjectSection({
  heading,
  text,
  image,
  imageFirstOnDesktop = false,
  imageTreatment,
}: ProjectSectionProps) {
  return (
    <section className="px-6 py-20 md:py-28" data-project-section>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div
          className={imageFirstOnDesktop ? "lg:order-2" : ""}
          data-section-text
        >
          <h2 className="mb-6 max-w-xl font-[family-name:var(--font-montserrat)] text-4xl font-bold leading-tight text-[#1B2A49] md:text-5xl">
            {heading}
          </h2>
          <p className="max-w-xl font-[family-name:var(--font-roboto)] text-lg leading-relaxed text-[#4D5360]">
            {text}
          </p>
        </div>

        <div
          className={imageFirstOnDesktop ? "lg:order-1" : ""}
          data-section-media
        >
          <ProjectImage image={image} treatment={imageTreatment} />
        </div>
      </div>
    </section>
  );
}

export default function SwitchplayProject() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F9F9F9]">
      <section className="relative isolate overflow-hidden bg-[#F4EFE7] px-6 py-20 md:py-28 lg:min-h-[calc(100vh-80px)] lg:py-24">
        <div
          className="absolute inset-0 -z-10 opacity-90"
          style={{
            background:
              "radial-gradient(circle at 78% 42%, rgba(146, 168, 184, 0.25), transparent 30%), radial-gradient(circle at 18% 22%, rgba(255, 184, 77, 0.15), transparent 28%), linear-gradient(135deg, #fbf8f1 0%, #f2ece3 52%, #e9e8e3 100%)",
          }}
        />

        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1fr)] lg:items-center lg:gap-24">
          <div className="max-w-2xl">
            <h1 className="mb-5 font-[family-name:var(--font-montserrat)] text-5xl font-bold leading-tight text-[#1B2A49] md:text-7xl">
              Switchplay
            </h1>
            <p className="mb-7 max-w-xl font-[family-name:var(--font-montserrat)] text-3xl font-semibold leading-tight text-[#1B2A49] md:text-5xl">
              Designing progression systems for noisy human environments.
            </p>
            <p className="mb-5 max-w-2xl font-[family-name:var(--font-roboto)] text-lg leading-relaxed text-[#4D5360] md:text-xl">
              Switchplay explores how people can make progress in complex environments where objective data, expert judgement, lived experience and social noise all interact.
            </p>
            <p className="max-w-2xl font-[family-name:var(--font-roboto)] text-base leading-relaxed text-[#4D5360] md:text-lg">
              The project began as a player development concept for professional football academies, where coaches, analysts, sport scientists, psychologists and players all contribute to development decisions. It later evolved into a broader system for structuring goals, actions and signals into reusable paths.
            </p>
          </div>

          <div className="relative mx-auto flex w-full justify-center lg:justify-end">
            <div className="absolute inset-y-10 left-1/2 -z-10 w-[68%] -translate-x-1/2 rounded-full bg-[#8CA4B4]/20 blur-3xl" />
            <div className="relative aspect-[780/1564] w-[min(78vw,500px)] lg:w-[min(42vw,560px)]">
              <Image
                src="/tebostudio/images/switchplay/deck.png"
                alt="Switchplay progression card deck stack"
                width={780}
                height={1564}
                priority
                className="h-full w-full object-contain drop-shadow-[0_36px_80px_rgba(27,42,73,0.25)]"
                sizes="(min-width: 1024px) 560px, 78vw"
              />
            </div>
          </div>
        </div>
      </section>

      <ProjectSection
        heading="Balancing data and human judgement"
        text="Development rarely follows data alone. Switchplay was designed to support objective evidence, professional expertise and personal experience within the same progression system."
        image={{
          src: "/tebostudio/images/switchplay/back.png",
          alt: "Back of a Switchplay card combining signal fields, video evidence, reflection and commentary",
          width: 794,
          height: 1146,
        }}
        imageTreatment="phone"
      />

      <ProjectSection
        heading="Reducing noise through structure"
        text="In complex environments, information is rarely scarce. More often, important signals become buried beneath competing priorities. Switchplay uses deliberate constraints - three channels, three steps and three signals - to help users focus on what matters most."
        image={{
          src: "/tebostudio/images/switchplay/front.png",
          alt: "Front of a Switchplay card showing three channels, three steps and three signals",
          width: 794,
          height: 1146,
        }}
        imageFirstOnDesktop
        imageTreatment="phone"
      />

      <ProjectSection
        heading="Designing progression through cards"
        text="Cards transform progression into a sequence of manageable stages. The metaphor makes development feel more tangible, approachable and human than traditional plans or dashboards."
        image={{
          src: "/tebostudio/images/switchplay/deck.png",
          alt: "Switchplay card stack framed as progression objects across stages",
          width: 780,
          height: 1564,
        }}
        imageTreatment="deck"
      />

      <ProjectSection
        heading="Humanising data visualisation"
        text="Traditional charts often frame progress as success or failure. Switchplay experiments with softer force-field visualisations that preserve context, uncertainty and interpretation."
        image={{
          src: "/tebostudio/images/switchplay/signals.png",
          alt: "Close-up of Switchplay force-field signal visualisation",
          width: 664,
          height: 682,
        }}
        imageFirstOnDesktop
        imageTreatment="signal"
      />

      <ProjectSection
        heading="From individual paths to shared progression systems"
        text="A single user may follow multiple journeys at once. In team environments, decks can represent individual players, creating a shared progression language across coaches, analysts and athletes."
        image={{
          src: "/tebostudio/images/switchplay/decks.png",
          alt: "Overview of multiple Switchplay decks representing parallel progression paths",
          width: 840,
          height: 1564,
        }}
        imageTreatment="wide"
      />

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl border-t border-[#1B2A49]/10 pt-10">
            <h2 className="mb-5 font-[family-name:var(--font-montserrat)] text-3xl font-bold leading-tight text-[#1B2A49] md:text-4xl">
              Find out more
            </h2>
            <p className="font-[family-name:var(--font-roboto)] text-lg leading-relaxed text-[#4D5360]">
              Interested in learning more about Switchplay or getting involved? Visit{" "}
              <a
                href="https://switchplay.ie"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B2A49] underline decoration-[#39A6A3]/50 underline-offset-4 transition-colors hover:text-[#39A6A3]"
              >
                switchplay.ie
              </a>{" "}
              or get in touch directly by emailing{" "}
              <a
                href="mailto:peter@switchplay.ie"
                className="font-medium text-[#1B2A49] underline decoration-[#39A6A3]/50 underline-offset-4 transition-colors hover:text-[#39A6A3]"
              >
                peter@switchplay.ie
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

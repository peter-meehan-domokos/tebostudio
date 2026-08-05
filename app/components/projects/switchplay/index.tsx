import Image from "next/image";

interface ProjectSectionProps {
  heading: string;
  text: string;
  text2?: string;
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
  text2,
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
          {text2 && (
              <p className="mt-4 max-w-xl font-[family-name:var(--font-roboto)] text-lg leading-relaxed text-[#4D5360]">
                {text2}
              </p>
          )}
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
              Designing shared paths for noisy human environments.
            </p>
            <p className="mb-5 max-w-2xl font-[family-name:var(--font-roboto)] text-lg leading-relaxed text-[#4D5360] md:text-xl">
              Switchplay is a peer-learning platform that helps people turn experience into structured, reusable paths that others can follow, adapt and build upon.
            </p>
            <p className="max-w-2xl font-[family-name:var(--font-roboto)] text-base leading-relaxed text-[#4D5360] md:text-lg mb-3">
              It supports progress in complex environments where objective data, expert judgement, lived experience and social noise all interact. Rather than treating knowledge as something delivered only by an institution or expert, Switchplay helps people learn from the practical experience of others while retaining their own judgement and context.
            </p>
            <p className="max-w-2xl font-[family-name:var(--font-roboto)] text-base leading-relaxed text-[#4D5360] md:text-lg">
              The project began in professional football player development, where players, coaches, analysts, sport scientists and psychologists all hold different parts of the development picture. It later evolved into a broader platform for creating and sharing paths made from goals, actions and meaningful signals.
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
        text="Development rarely follows data alone. Switchplay brings objective evidence, professional expertise, peer knowledge and personal experience into the same progression path."
        text2="Data can inform a decision without becoming the decision. The person following the path remains responsible for interpreting signals in relation to their own circumstances."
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
        text="In complex environments, information is rarely scarce. More often, useful experience and important signals become buried beneath competing priorities."
        text2="Switchplay uses deliberate constraints—three channels, three steps and three signals—to help creators express what matters clearly and help followers focus without becoming overwhelmed."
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
        text="Cards turn a path into a sequence of manageable stages. Each card can bring together practical actions, guidance, evidence and reflection in a form that feels more tangible and approachable than a traditional plan or dashboard."
        text2="The card structure also helps creators translate lived experience into something another person can understand and use."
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
        text="Traditional charts can frame progress too quickly as success or failure. Switchplay experiments with softer force-field visualisations that preserve context, uncertainty and interpretation."
        text2="Signals are there to support reflection and conversation—not to replace human judgement or define the person following the path."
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
        heading="From individual paths to shared, adaptable paths"
        text="A Switchplay path can begin with one person’s experience, but its value grows when that knowledge is structured into a reusable deck that others can follow, adapt and learn from through action and reflection."
        text2="In teams and organisations, shared decks can also create a common language for progression across coaches, practitioners, colleagues and participants without requiring everyone to hold the same perspective."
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

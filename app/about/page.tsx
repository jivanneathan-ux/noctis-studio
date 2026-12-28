import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ParallaxImage from "@/components/ui/ParallaxImage";
import StatsGrid from "@/components/home/StatsGrid";
import { processSteps } from "@/data/services";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Meet NOCTIS, an independent photography and film studio in Kuala Lumpur working worldwide.",
  openGraph: {
    title: "About NOCTIS Studio",
    description: "An independent eye, a quiet obsession. Meet the studio behind the images.",
    images: ["/images/studio/about-2.jpg"],
  },
};

const values = [
  {
    number: "01",
    title: "Curiosity over convention",
    text: "We look for the image other people walk past — the gesture, the pause, the light that changes a room.",
  },
  {
    number: "02",
    title: "Restraint in the edit",
    text: "One idea, one light, no filler. We remove until the photograph says exactly what it needs to.",
  },
  {
    number: "03",
    title: "People before pixels",
    text: "The best sets are calm, collaborative and kind. Trust is part of the craft, not a separate department.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="The studio"
        title={<>We make images<br />with a <em className="italic text-bronze">pulse.</em></>}
        description="An independent photography and film studio built around a simple belief: the best work begins with attention."
        image="/images/studio/about-2.jpg"
        imageAlt="A film crew silhouetted against studio lighting"
        meta="Kuala Lumpur — Working worldwide"
      />

      <section aria-labelledby="about-story" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div id="about-story">
              <SectionHeading
                label="Our story"
                title={<>Independent by<br /><em className="italic text-bronze">design.</em></>}
              />
            </div>
            <Reveal delay={0.15}>
              <p className="mt-8 text-lg leading-relaxed text-bone/75">
                NOCTIS began in 2012 with a borrowed camera, a small apartment in
                Kuala Lumpur, and a belief that photography could still feel personal.
              </p>
              <p className="mt-5 leading-relaxed text-ash">
                Today we are a close-knit team of photographers, directors and
                post-production artists. We stay intentionally small so the person who
                has the idea is the person who makes the image.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ParallaxImage
                src="/images/studio/about-1.jpg"
                alt="A photographer holding a medium format camera in a dark studio"
                className="aspect-[4/5] bg-charcoal"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div id="values-title">
            <SectionHeading label="What guides us" title={<>A few things we<br /><em className="italic text-bronze">refuse to compromise.</em></>} />
          </div>
          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.number} delay={index * 0.1} className="h-full">
                <article className="h-full bg-coal p-7 md:p-9">
                  <span className="font-serif-display text-sm italic text-bronze">{value.number}</span>
                  <h3 className="font-serif-display mt-10 text-3xl font-light text-bone">{value.title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-ash">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div id="process-title">
            <SectionHeading label="How we work" title={<>A clear path from<br /><em className="italic text-bronze">brief to final frame.</em></>} />
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <article className="border-t border-line pt-6">
                  <span className="font-serif-display text-sm italic text-bronze">{step.number}</span>
                  <h3 className="font-serif-display mt-8 text-3xl font-light text-bone">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ash">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Studio in numbers" className="px-5 pb-24 md:px-10 md:pb-36">
        <div className="mx-auto max-w-[1600px]">
          <StatsGrid />
          <Reveal>
            <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">Based in</p>
                <p className="font-serif-display mt-3 text-3xl font-light text-bone">Kuala Lumpur, Malaysia</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">Working across</p>
                <p className="font-serif-display mt-3 text-3xl font-light text-bone">The world, one story at a time</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ServiceAccordion from "@/components/ui/ServiceAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { processSteps, services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Photography, film and motion, art direction and post-production — one cinematic studio from idea to final delivery.",
  openGraph: {
    title: "Services — NOCTIS Studio",
    description: "Photography, film, art direction and post-production under one roof.",
    images: ["/images/reference/studio/showreel.webp"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title={<>One studio.<br /><em className="italic text-bronze">Every frame.</em></>}
        description="From the first mood board to the final colour grade, we bring the whole picture under one roof."
        image="/images/reference/studio/showreel.webp"
        imageAlt="A cinematic film set lit with warm light"
        meta="Photography / Film & Motion / Creative Direction / Post Production"
      />

      <section aria-labelledby="services-list" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div id="services-list">
            <SectionHeading label="Capabilities" title={<>Choose a discipline.<br /><em className="italic text-bronze">Or bring us the whole story.</em></>} />
          </div>
          <Reveal delay={0.1}>
            <div className="mt-16">
              <ServiceAccordion services={services} />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="services-process" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div id="services-process">
            <SectionHeading label="The process" title={<>Clear at every step.<br /><em className="italic text-bronze">Calm on set.</em></>} />
          </div>
          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="h-full">
                <article className="h-full bg-coal p-7">
                  <span className="font-serif-display text-sm italic text-bronze">{step.number}</span>
                  <p className="mt-10 text-[10px] uppercase tracking-[0.22em] text-ash">{step.title}</p>
                  <h3 className="font-serif-display mt-3 text-3xl font-light text-bone">{step.heading}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ash">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ash">
              Every engagement is scoped individually. We will send a clear proposal,
              timeline and deliverables list before anything is confirmed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

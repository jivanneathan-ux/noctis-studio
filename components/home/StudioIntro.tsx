import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Editorial";

const details = [
  { label: "Founded", value: "2014" },
  { label: "Crew", value: "9 people" },
  { label: "Base", value: "Lisbon, PT" },
];

export default function StudioIntro() {
  return (
    <section
      aria-labelledby="studio-intro-title"
      className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-16">
          <Reveal>
            <SectionLabel number="02" label="The Studio" />
            <h2
              id="studio-intro-title"
              className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl"
            >
              Looking beyond <em className="italic text-bronze">the frame.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/75">
              NOCTIS started with a simple belief: the pictures people remember are
              the ones that make them feel something.
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-ash">
              We work across photography, film, creative direction and post-production.
              Small crews, considered light and plenty of patience. The result is work
              that feels honest, calm and built to last.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-line py-6">
              {details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-[9px] uppercase tracking-[0.22em] text-ash">{detail.label}</dt>
                  <dd className="font-serif-display mt-2 text-2xl font-light text-bone">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.28}>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-3 border-b border-bone/30 pb-2 text-[11px] font-medium uppercase tracking-[0.25em] text-bone transition-colors hover:border-bronze hover:text-bronze"
            >
              Discover Our Story
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <ParallaxImage
              src="/images/reference/studio/production.webp"
              alt="The NOCTIS crew preparing a film set in Lisbon"
              className="aspect-[4/5] bg-charcoal lg:aspect-[5/6]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[10px] uppercase tracking-[0.25em] text-ash">
              <span>Behind the scenes</span>
              <span className="text-bronze">Lisbon / 2026</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

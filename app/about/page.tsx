import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ParallaxImage from "@/components/ui/ParallaxImage";
import StatsGrid from "@/components/home/StatsGrid";

export const metadata: Metadata = {
  title: "About the Studio",
  description:
    "Meet NOCTIS, an independent photography and film studio in Lisbon working worldwide.",
  openGraph: {
    title: "About NOCTIS Studio",
    description: "A small crew of photographers, directors and editors, working with intention.",
    images: ["/images/reference/studio/production.webp"],
  },
};

const approach = [
  {
    numeral: "I",
    number: "01",
    label: "Observe",
    title: "Find the moment.",
    text: "We watch before we shoot. Gestures, glances and details that make a story feel lived in.",
  },
  {
    numeral: "II",
    number: "02",
    label: "Compose",
    title: "Give it direction.",
    text: "Every frame balances light, space and movement until it speaks its own language.",
  },
  {
    numeral: "III",
    number: "03",
    label: "Preserve",
    title: "Make it last.",
    text: "Work that stays meaningful after the campaign, the season or the moment has passed.",
  },
];

const crew = [
  {
    name: "Marta Ventura",
    role: "Founder · Director of Photography",
    image: "/images/reference/testimonials/ines-duarte.webp",
  },
  {
    name: "Jonas Ekberg",
    role: "Film Director",
    image: "/images/reference/testimonials/kenji-mori.webp",
  },
  {
    name: "Amara Okafor",
    role: "Producer",
    image: "/images/reference/instagram/02.webp",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Our Story"
        title={<>We believe the best pictures<br /><em className="italic text-bronze">are felt before they are seen.</em></>}
        description="We started NOCTIS in a rented Lisbon basement with two cameras, one light and a stubborn idea that calm images could cut through a loud world."
        image="/images/reference/studio/production.webp"
        imageAlt="The NOCTIS crew preparing a film set in Lisbon"
        meta="Lisbon, PT — Working worldwide"
      />

      <section aria-labelledby="about-story" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div id="about-story">
              <SectionHeading
                label="Ten years on"
                title={<>Independent by<br /><em className="italic text-bronze">design.</em></>}
              />
            </div>
            <Reveal delay={0.15}>
              <p className="mt-8 text-lg leading-relaxed text-bone/75">
                Ten years on, we are a small crew of photographers, directors and editors working
                across portraits, fashion, documentary and brand film.
              </p>
              <p className="mt-5 leading-relaxed text-ash">
                We still work the same way. We listen first, keep crews small and give every frame
                the time it needs.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ParallaxImage
                src="/images/reference/studio/red-frame.webp"
                alt="A camera monitor glowing red during a NOCTIS production"
                className="aspect-[4/5] bg-charcoal"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div id="approach-title">
            <SectionHeading label="The Approach" title={<>Less noise. <em className="italic text-bronze">More meaning.</em></>} />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ash">
              Strong work does not need to shout. It needs intention, patience and room for real moments.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
            {approach.map((item, index) => (
              <Reveal key={item.numeral} delay={index * 0.08}>
                <article>
                  <div className="flex items-center justify-between">
                    <span className="font-serif-display text-7xl font-light leading-none text-bronze/70">{item.numeral}</span>
                    <span className="text-[9px] uppercase tracking-[0.22em] text-ash">
                      {item.number} — {item.label}
                    </span>
                  </div>
                  <h3 className="font-serif-display mt-10 text-4xl font-light text-bone">{item.title}</h3>
                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="crew-title" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div id="crew-title">
            <SectionHeading label="The Crew" title={<>Small crew, <em className="italic text-bronze">big attention.</em></>} />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ash">
              A tight team of image makers. We bring in trusted collaborators when a project calls for more hands.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {crew.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.08}>
                <article>
                  <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-charcoal">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="editorial-image object-cover"
                    />
                  </div>
                  <h3 className="font-serif-display mt-5 text-3xl font-light text-bone">{member.name}</h3>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-ash">{member.role}</p>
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
                <p className="font-serif-display mt-3 text-3xl font-light text-bone">Lisbon, Portugal</p>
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

import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Editorial";

const principles = [
  {
    numeral: "I",
    number: "01",
    label: "Observe",
    title: "Find the moment.",
    text: "We watch before we shoot. Gestures, glances and small details that make a story feel lived in.",
  },
  {
    numeral: "II",
    number: "02",
    label: "Direct",
    title: "Give it direction.",
    text: "Every frame balances light, space and movement until it speaks a visual language of its own.",
  },
  {
    numeral: "III",
    number: "03",
    label: "Distill",
    title: "Make it last.",
    text: "We craft work that stays meaningful long after the campaign, the season or the moment has passed.",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="border-b border-line bg-ink px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="04" label="The Approach" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="approach-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl lg:text-8xl"
              >
                Less noise. <em className="italic text-bronze">More meaning.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              Strong work does not need to shout. It needs intention. We start with
              the story, find the atmosphere and leave room for real moments to happen.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8 lg:mt-24">
          {principles.map((principle, index) => (
            <Reveal key={principle.numeral} delay={index * 0.08}>
              <article>
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-7xl font-light leading-none text-bronze/70 md:text-8xl">
                    {principle.numeral}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.22em] text-ash">
                    {principle.number} — {principle.label}
                  </span>
                </div>
                <h3 className="font-serif-display mt-10 text-4xl font-light text-bone md:text-5xl">
                  {principle.title}
                </h3>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash">
                  {principle.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

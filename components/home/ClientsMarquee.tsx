import { site } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Editorial";

export default function ClientsMarquee() {
  const clients = [...site.clients, ...site.clients, ...site.clients, ...site.clients];
  return (
    <section
      aria-labelledby="clients-title"
      className="border-b border-line bg-ink px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="06" label="Who We Work With" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="clients-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl"
              >
                Made with people,<br />
                <em className="italic text-bronze">not just for them.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              We collaborate with founders, artists, entrepreneurs and individuals
              who care about how their stories are seen and remembered.
            </p>
          </Reveal>
        </div>
      </div>
      <div className="mask-fade-x mt-16 overflow-hidden border-y border-line py-8 md:mt-20 md:py-10">
        <div className="flex w-max animate-marquee items-center gap-12 pr-12 md:gap-20 md:pr-20">
          {clients.map((client, index) => (
            <div key={`${client}-${index}`} className="flex items-center gap-12 md:gap-20">
              <span
                aria-hidden={index >= site.clients.length}
                className="font-serif-display whitespace-nowrap text-4xl font-light tracking-[0.02em] text-bone/55 transition-colors hover:text-bronze md:text-6xl"
              >
                {client}
              </span>
              <span className="font-serif-display text-3xl text-bronze/70" aria-hidden>
                *
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

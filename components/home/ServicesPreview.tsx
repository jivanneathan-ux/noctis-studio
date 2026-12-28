import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function ServicesPreview() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="border-b border-line bg-ink px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="03" label="What We Do" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="services-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl lg:text-8xl"
              >
                From first idea to <em className="italic text-bronze">final frame.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              Creative direction, production and craft under one roof, so every
              project keeps a clear point of view from start to finish.
            </p>
            <div className="mt-6">
              <PillLink href="/services" variant="dark">
                Explore Services
              </PillLink>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line lg:mt-20">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.05}>
              <Link
                href="/services"
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-line py-8 transition-colors hover:bg-bone/[0.02] md:gap-8 md:py-10"
              >
                <span className="pt-2 text-[10px] tracking-[0.2em] text-ember">
                  {service.number}
                </span>
                <div className="grid gap-5 md:grid-cols-[150px_1fr] md:items-center">
                  <div className="img-zoom relative hidden aspect-[4/3] overflow-hidden bg-charcoal md:block">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="150px"
                      className="editorial-image object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif-display text-4xl font-light leading-none text-bone transition-colors group-hover:text-bronze md:text-6xl">
                      {service.title}
                    </h3>
                    <p className="mt-5 max-w-md text-xs leading-relaxed text-ash md:text-sm">
                      {service.short}
                    </p>
                    <p className="mt-4 text-[8px] uppercase tracking-[0.2em] text-bone/35 md:text-[9px]">
                      {service.deliverables.join(" · ")}
                    </p>
                  </div>
                </div>
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-bone/60 transition-all duration-300 group-hover:border-bronze group-hover:bg-bronze group-hover:text-ink md:h-12 md:w-12">
                  <ArrowUpRight size={16} strokeWidth={1.4} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

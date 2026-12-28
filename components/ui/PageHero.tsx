import type { ReactNode } from "react";
import ParallaxImage from "./ParallaxImage";
import Reveal from "./Reveal";
import { SectionLabel } from "./Editorial";

interface PageHeroProps {
  label: string;
  title: ReactNode;
  description?: string;
  image?: string;
  imageAlt?: string;
  meta?: string;
}

export default function PageHero({
  label,
  title,
  description,
  image,
  imageAlt = "NOCTIS Studio photography",
  meta,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[72vh] items-end overflow-hidden border-b border-line bg-ink">
      {image && (
        <div className="absolute inset-0">
          <ParallaxImage src={image} alt={imageAlt} className="h-full" sizes="100vw" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/65" />
      <div className="relative z-10 mx-auto w-full max-w-[1800px] px-5 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
        <Reveal>
          <SectionLabel label={label} />
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-serif-display mt-7 max-w-6xl text-6xl font-light leading-[0.88] tracking-[-0.035em] text-bone sm:text-7xl md:text-8xl lg:text-[8rem]">
            {title}
          </h1>
        </Reveal>
        {(description || meta) && (
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              {description && (
                <p className="max-w-xl text-sm leading-relaxed text-bone/70 md:text-base">{description}</p>
              )}
              {meta && (
                <p className="text-[10px] uppercase tracking-[0.28em] text-ash">{meta}</p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

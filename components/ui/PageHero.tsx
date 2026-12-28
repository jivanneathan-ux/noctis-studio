import type { ReactNode } from "react";
import ParallaxImage from "./ParallaxImage";
import Reveal from "./Reveal";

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
    <section className="relative flex min-h-[68vh] items-end overflow-hidden border-b border-line bg-ink">
      {image && (
        <div className="absolute inset-0">
          <ParallaxImage src={image} alt={imageAlt} className="h-full" sizes="100vw" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/70" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">
            <span className="inline-block h-px w-8 bg-bronze" aria-hidden />
            {label}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-serif-display mt-6 max-w-5xl text-6xl font-light leading-[0.98] tracking-tight text-bone sm:text-7xl md:text-8xl lg:text-[7rem]">
            {title}
          </h1>
        </Reveal>
        {(description || meta) && (
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              {description && (
                <p className="max-w-xl text-base leading-relaxed text-bone/75 md:text-lg">{description}</p>
              )}
              {meta && (
                <p className="text-[10px] uppercase tracking-[0.3em] text-ash">{meta}</p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

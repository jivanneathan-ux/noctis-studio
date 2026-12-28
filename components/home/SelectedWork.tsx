"use client";

import { useRef, useState, type UIEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/featured-projects";
import { CircleButton, PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function SelectedWork() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function change(direction: number) {
    const next = (active + direction + featuredProjects.length) % featuredProjects.length;
    const track = trackRef.current;
    const slide = track?.children[next] as HTMLElement | undefined;

    if (track && slide) {
      const left = track.scrollLeft + slide.getBoundingClientRect().left - track.getBoundingClientRect().left;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
    }
    setActive(next);
  }

  function onScroll(event: UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    const firstSlide = track.children[0] as HTMLElement | undefined;
    if (!firstSlide) return;
    const slideWidth = firstSlide.getBoundingClientRect().width + 24;
    const next = Math.max(0, Math.min(featuredProjects.length - 1, Math.round(track.scrollLeft / slideWidth)));
    if (next !== active) setActive(next);
  }

  return (
    <section
      id="work"
      aria-labelledby="selected-work-title"
      className="border-b border-line bg-ink px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="01" label="Selected Work" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="selected-work-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl lg:text-8xl"
              >
                Visual stories, <em className="italic text-bronze">carefully told.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              From intimate portraits to cinematic campaigns, we make images that
              hold more than a moment. They hold a feeling.
            </p>
            <div className="mt-6">
              <PillLink href="/work" variant="dark">
                View All Work
              </PillLink>
            </div>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] focus-visible:outline-bronze [&::-webkit-scrollbar]:hidden lg:mt-20"
        >
          {featuredProjects.map((project, index) => (
            <div
              key={project.slug}
              className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]"
            >
              <div role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${featuredProjects.length}`}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block"
                  aria-label={`View ${project.title}`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-smoke">
                    <Image
                      src={project.cover}
                      alt={`${project.title} — ${project.category}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                      className="img-zoom editorial-image object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-[9px] uppercase tracking-[0.2em] text-bone/70">
                      <span>{project.location}</span>
                      <span>{project.year}</span>
                    </div>
                    <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-bone/30 bg-ink/20 text-bone backdrop-blur-sm transition-all duration-300 group-hover:border-bronze group-hover:bg-bronze group-hover:text-ink">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
                    <div>
                      <h3 className="font-serif-display text-3xl font-light text-bone transition-colors group-hover:text-bronze md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[9px] uppercase tracking-[0.24em] text-ash">
                        {project.category}
                      </p>
                    </div>
                    <span className="pt-1 text-[9px] tracking-[0.18em] text-ash">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-5 md:mt-14">
          <div className="h-px flex-1 bg-line">
            <div
              className="h-px bg-bone/70 transition-all duration-500"
              style={{ width: `${((active + 1) / featuredProjects.length) * 100}%` }}
            />
          </div>
          <span className="shrink-0 text-[9px] tracking-[0.2em] text-ash" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
          </span>
          <div className="flex gap-3">
            <CircleButton label="Previous projects" onClick={() => change(-1)}>
              <ArrowLeft size={15} />
            </CircleButton>
            <CircleButton label="Next projects" onClick={() => change(1)}>
              <ArrowRight size={15} />
            </CircleButton>
          </div>
        </div>
      </div>
    </section>
  );
}

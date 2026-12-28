"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { CircleButton, PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function SelectedWork() {
  const [start, setStart] = useState(0);
  const visible = Array.from({ length: 3 }, (_, index) =>
    projects[(start + index) % projects.length]
  );

  function change(direction: number) {
    setStart((current) => (current + direction + projects.length) % projects.length);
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={`${project.slug}-${start}`} delay={index * 0.06}>
              <Link
                href={`/work/${project.slug}`}
                className="group block"
                aria-label={`View ${project.title}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-smoke">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
                    {String((start + index) % projects.length + 1).padStart(2, "0")}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-5 md:mt-14">
          <div className="h-px flex-1 bg-line">
            <div
              className="h-px bg-bone/70 transition-all duration-500"
              style={{ width: `${((start + 1) / projects.length) * 100}%` }}
            />
          </div>
          <span className="shrink-0 text-[9px] tracking-[0.2em] text-ash" aria-live="polite">
            {String(start + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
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

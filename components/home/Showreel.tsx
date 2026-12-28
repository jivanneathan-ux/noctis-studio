"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Editorial";

const frames = [
  "/images/reference/studio/showreel.webp",
  "/images/reference/studio/production.webp",
  "/images/reference/studio/red-frame.webp",
  "/images/reference/studio/film-motion.webp",
];

export default function Showreel() {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % frames.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section
      id="showreel"
      aria-labelledby="showreel-title"
      className="border-b border-line bg-coal px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionLabel label="Showreel 2026" />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[8px] uppercase tracking-[0.22em] text-ash md:text-[9px]">
              <span>NOCTIS — Showreel 2026</span>
              <span>24 FPS · 2.39:1 · ProRes 4444</span>
              <span>03:48</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="corner-frame relative mt-8 aspect-video w-full overflow-hidden bg-ink">
            <Image
              key={frames[active]}
              src={frames[active]}
              alt="A frame from the NOCTIS 2026 showreel"
              fill
              sizes="(min-width: 1800px) 1800px, 100vw"
              className={`editorial-image object-cover transition-opacity duration-700 ${playing ? "opacity-90" : "opacity-75"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/20" />
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Pause showreel frame preview" : "Play showreel frame preview"}
              className="group absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone/50 bg-bone text-ink shadow-2xl transition-transform duration-300 hover:scale-105 md:h-28 md:w-28"
            >
              {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" className="ml-1" />}
            </button>
            <div className="absolute bottom-5 left-5 flex items-center gap-3 text-[8px] uppercase tracking-[0.22em] text-bone/65 md:bottom-7 md:left-7 md:text-[9px]">
              <span className={`h-1.5 w-1.5 rounded-full ${playing ? "bg-ember" : "bg-bone/50"}`} />
              {playing ? "Playing showreel preview" : "Play — Showreel"}
            </div>
            <span className="absolute right-5 top-5 text-[9px] tracking-[0.2em] text-bone/60 md:right-7 md:top-7">
              {String(active + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <h2
              id="showreel-title"
              className="font-serif-display text-5xl font-light leading-[0.9] tracking-[-0.035em] text-bone md:text-7xl"
            >
              Every story<br />
              <em className="italic text-bronze">has a rhythm.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              A study of movement, atmosphere and the quiet moments that live
              between the obvious ones.
            </p>
            <p className="mt-5 text-[9px] uppercase tracking-[0.22em] text-bone/40">
              Showreel · 03:48
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

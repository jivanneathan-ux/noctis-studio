"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2 } from "lucide-react";

const frames = [
  "/images/showreel.jpg",
  "/images/work/velvet-hour.jpg",
  "/images/work/night-drive.jpg",
];

export default function Showreel() {
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setFrame((f) => (f + 1) % frames.length), 1800);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section aria-labelledby="showreel-title" className="relative h-[70vh] min-h-[480px] overflow-hidden border-y border-line bg-charcoal">
      <AnimatePresence initial={false}>
        <motion.div
          key={playing ? frame : "poster"}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: playing ? 1.08 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={playing ? frames[frame] : frames[0]}
            alt="NOCTIS showreel — cinematic film production still"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-10 md:px-10 md:pb-14">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">Showreel / 2025</p>
            <h2 id="showreel-title" className="font-serif-display mt-3 text-4xl font-light text-bone md:text-6xl">
              In motion.
            </h2>
            <p className="mt-3 text-sm text-bone/65">A selection of film, light and movement.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-bone/60 sm:flex">
              <Volume2 size={14} /> Sound off
            </span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause showreel preview" : "Play showreel preview"}
              aria-pressed={playing}
              className="group flex h-20 w-20 items-center justify-center rounded-full border border-bone/40 bg-ink/20 text-bone backdrop-blur-md transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-ink md:h-24 md:w-24"
            >
              {playing ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PillLink } from "@/components/ui/Editorial";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] overflow-hidden bg-ink"
    >
      <motion.div
        initial={{ scale: 1.08, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/design/hero.jpg"
          alt="A figure moving through red fabric in a dark studio"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/25 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      <div className="absolute inset-0 bg-ink/10" />

      <div className="corner-frame relative z-10 mx-auto flex min-h-[100svh] max-w-[1800px] flex-col px-5 pb-10 pt-28 md:px-10 md:pb-12 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="flex items-center justify-between gap-4 text-[8px] uppercase tracking-[0.22em] text-bone/55 md:text-[9px] md:tracking-[0.28em]"
        >
          <span>Photography / Film / Visual Storytelling</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden />
            REC&nbsp; 00:12:24:08
          </span>
          <span className="hidden md:inline">ISO 800&nbsp; · &nbsp;F/1.4&nbsp; · &nbsp;1/500</span>
        </motion.div>

        <div className="mt-auto max-w-6xl pt-28 md:pt-36">
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-[clamp(4.8rem,10vw,10rem)] font-light leading-[0.82] tracking-[-0.045em] text-bone"
          >
            Stories told in
            <span className="mt-2 block pl-[0.12em] italic text-bronze">
              available light.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-9 flex flex-col gap-7 md:mt-12 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-md text-sm leading-relaxed text-bone/70 md:text-base">
              NOCTIS is an independent photography and film studio. We make quiet,
              cinematic work for brands, artists and people with something to say.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <PillLink href="/work" variant="light">
                Explore Our Work
              </PillLink>
              <PillLink href="/contact" variant="dark">
                Start a Project
              </PillLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

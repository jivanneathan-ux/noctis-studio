"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 1, delay: 1.7 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* Background */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Photographer in a dark studio lit by a single shaft of warm light"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-16 pt-40 md:px-10 md:pb-24"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-bronze"
        >
          <span className="inline-block h-px w-10 bg-bronze" aria-hidden />
          Photography &amp; Film Studio — Est. 2012
        </motion.p>

        <h1 className="font-serif-display max-w-6xl text-[13vw] font-light leading-[0.95] tracking-tight text-bone sm:text-7xl md:text-8xl lg:text-[7.5rem]">
          <span className="block overflow-hidden pb-1">
            <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block">
              We photograph
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span custom={1} variants={line} initial="hidden" animate="show" className="block">
              the <em className="italic text-bronze">dark,</em>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span custom={2} variants={line} initial="hidden" animate="show" className="block">
              beautifully.
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.8 }}
            className="max-w-md text-base leading-relaxed text-bone/75 md:text-lg"
          >
            An independent studio crafting cinematic imagery for brands,
            publications and people who refuse the ordinary.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.25, duration: 0.8 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 bg-bone px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:bg-bronze"
            >
              View selected work
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-bone/30 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-bone transition-all duration-300 hover:border-bronze hover:text-bronze"
            >
              Start a project
            </Link>
          </motion.div>
        </div>

        {/* Bottom meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-16 flex items-center justify-between border-t border-line pt-6 text-[10px] uppercase tracking-[0.3em] text-ash"
        >
          <span>Kuala Lumpur — Worldwide</span>
          <span className="hidden items-center gap-2 md:flex">
            Scroll
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ArrowDown size={13} className="text-bronze" />
            </motion.span>
          </span>
          <span>240+ Projects</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

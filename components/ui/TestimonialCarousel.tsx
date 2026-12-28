"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  function go(dir: number) {
    setDirection(dir);
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }

  const t = testimonials[index];

  return (
    <div className="relative">
      <Quote size={40} className="text-bronze/40" aria-hidden />
      <div className="mt-6 min-h-[180px] md:min-h-[160px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.figure
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote className="font-serif-display max-w-3xl text-2xl font-light leading-snug text-bone md:text-4xl">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 text-sm text-ash">
              <span className="text-bone">{t.name}</span> — {t.role},{" "}
              {t.company}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <button
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-bone transition-all hover:border-bronze hover:bg-bronze hover:text-ink"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-bone transition-all hover:border-bronze hover:bg-bronze hover:text-ink"
        >
          <ArrowRight size={18} />
        </button>
        <span className="ml-2 font-serif-display text-sm italic text-ash">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(testimonials.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

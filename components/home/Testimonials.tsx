"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { CircleButton, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const testimonial = testimonials[active];

  function change(index: number) {
    setDirection(index > active ? 1 : -1);
    setActive((index + testimonials.length) % testimonials.length);
  }

  return (
    <section
      aria-labelledby="testimonials-title"
      className="border-b border-line bg-ink px-5 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <Reveal>
          <SectionLabel number="08" label="Client Stories" center />
          <p className="mt-4 text-[8px] uppercase tracking-[0.25em] text-ash md:text-[9px]">
            Words from the other side of the lens.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <Quote size={32} strokeWidth={1} className="mt-12 text-bronze/70" aria-hidden />
        </Reveal>
        <h2 id="testimonials-title" className="sr-only">
          Client testimonials
        </h2>
        <div className="mt-8 min-h-[300px] w-full md:min-h-[260px]" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="font-serif-display text-[clamp(2.2rem,4.5vw,4.8rem)] font-light leading-[1.04] tracking-[-0.025em] text-bone">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-9 flex items-center justify-center gap-3">
                <span className="relative h-10 w-10 overflow-hidden rounded-full border border-line bg-smoke">
                  <Image
                    src={active === 0 ? "/images/design/ember-hours.jpg" : "/images/design/gallery-alley.jpg"}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span className="text-left">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-bone">
                    {testimonial.name}
                  </span>
                  <span className="mt-1 block text-[8px] uppercase tracking-[0.18em] text-ash">
                    {testimonial.role} · {testimonial.company}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center gap-6">
          <CircleButton label="Previous testimonial" onClick={() => change(active - 1)}>
            <ArrowLeft size={15} />
          </CircleButton>
          <div className="flex items-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                onClick={() => change(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === active}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === active ? "w-5 bg-bronze" : "w-1.5 bg-bone/25 hover:bg-bone/50"
                }`}
              />
            ))}
          </div>
          <CircleButton label="Next testimonial" onClick={() => change(active + 1)}>
            <ArrowRight size={15} />
          </CircleButton>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { site } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Editorial";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }
    setCount(0);
    const start = performance.now();
    const duration = 1500;
    let frame = 0;
    function tick(now: number) {
      const progress = Math.max(0, Math.min((now - start) / duration, 1));
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  // The final value is present in the server/no-JS render; motion starts on entry.
  return (
    <span ref={ref}>
      {inView ? count : value}
      {suffix}
    </span>
  );
}

export default function StatsGrid() {
  return (
    <section
      aria-labelledby="stats-title"
      className="border-b border-line bg-coal px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <Reveal>
          <div className="flex items-center justify-between gap-5">
            <SectionLabel number="05" label="By the Numbers" />
            <span className="text-[9px] uppercase tracking-[0.22em] text-ash">Since 2014</span>
          </div>
        </Reveal>
        <h2 id="stats-title" className="sr-only">
          NOCTIS Studio in numbers
        </h2>
        <div className="mt-14 grid grid-cols-2 md:mt-20 md:grid-cols-4">
          {site.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06}>
              <div
                className={`px-2 py-8 md:px-8 md:py-4 ${
                  index > 0 ? "md:border-l md:border-line" : ""
                } ${index >= 2 ? "border-t border-line md:border-t-0" : ""} ${
                  index === 2 ? "md:border-l md:border-line" : ""
                }`}
              >
                <p className="font-serif-display text-7xl font-light leading-none tracking-[-0.04em] text-bone md:text-8xl lg:text-9xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-5 text-[8px] uppercase tracking-[0.22em] text-ash md:text-[9px]">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

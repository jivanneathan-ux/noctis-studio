"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    const start = performance.now();
    const duration = 1500;
    let raf = 0;
    let timeout = 0;

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(() => setDone(true), 250);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-display text-4xl tracking-[0.35em] text-bone md:text-5xl"
            >
              NOCTIS
            </motion.p>
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-ash">
            Photography &amp; Film Studio
          </p>
          <div className="mt-10 h-px w-48 bg-line">
            <div
              className="h-full bg-bronze transition-[width] duration-100 ease-linear"
              style={{ width: `${count}%` }}
            />
          </div>
          <p className="mt-4 font-serif-display text-sm italic text-bone/60">{count}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

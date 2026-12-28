"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

interface HorizontalGalleryProps {
  items: GalleryItem[];
  title: string;
}

export default function HorizontalGallery({
  items,
  title,
}: HorizontalGalleryProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-78%"]);

  return (
    <>
      {/* Desktop / tablet: pinned horizontal scroll */}
      <div ref={targetRef} className="relative hidden h-[320vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mb-10 flex items-end justify-between px-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">
                Recent work
              </p>
              <h2 className="font-serif-display mt-3 text-4xl font-light text-bone md:text-5xl">
                {title}
              </h2>
            </div>
            <p className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-ash lg:flex">
              Keep scrolling
              <MoveRight size={16} className="text-bronze" />
            </p>
          </div>
          <motion.div style={{ x }} className="flex gap-6 pl-10 pr-[10vw]">
            {items.map((item, i) => (
              <figure
                key={item.src + i}
                className={`group relative shrink-0 overflow-hidden ${
                  i % 2 === 0 ? "w-[26vw]" : "mt-16 w-[22vw]"
                }`}
              >
                <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-charcoal">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="26vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-ash">
                  <span>{item.caption}</span>
                  <span className="font-serif-display italic normal-case tracking-normal text-bronze">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile: heading and simple grid */}
      <div className="px-5 pb-8 pt-20 md:hidden">
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">Recent work</p>
        <h2 className="font-serif-display mt-3 text-4xl font-light text-bone">{title}</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 px-5 pb-20 md:hidden">
        {items.map((item, i) => (
          <figure key={item.src + i} className={i % 2 ? "mt-8" : ""}>
            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[10px] uppercase tracking-[0.2em] text-ash">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

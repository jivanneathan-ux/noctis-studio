"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/data/services";

interface ServiceAccordionProps {
  services: Service[];
}

export default function ServiceAccordion({ services }: ServiceAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null);

  return (
    <div className="border-t border-line">
      {services.map((service) => {
        const open = openId === service.id;
        return (
          <div key={service.id} className="border-b border-line">
            <button
              onClick={() => setOpenId(open ? null : service.id)}
              aria-expanded={open}
              aria-controls={open ? `service-${service.id}` : undefined}
              className="group flex w-full items-center gap-5 py-7 text-left md:gap-10 md:py-9"
            >
              <span className="font-serif-display text-sm italic text-bronze">
                {service.number}
              </span>
              <span
                className={`font-serif-display flex-1 text-3xl font-light transition-colors duration-300 md:text-5xl ${
                  open ? "text-bronze" : "text-bone group-hover:text-bronze"
                }`}
              >
                {service.title}
              </span>
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                  open
                    ? "rotate-45 border-bronze bg-bronze text-ink"
                    : "border-line text-bone group-hover:border-bronze"
                }`}
              >
                <Plus size={18} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`service-${service.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 pl-0 md:grid-cols-[160px_1fr_1fr] md:pl-24">
                    <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-[4/5]">
                      <Image
                        src={service.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 160px"
                        className="editorial-image object-cover"
                      />
                    </div>
                    <div>
                      <p className="max-w-md leading-relaxed text-bone/70">
                        {service.description}
                      </p>
                      <Link
                        href="/contact"
                        className="group mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-bronze"
                      >
                        Discuss this service
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                      <p className="mt-4 text-sm text-ash">{service.startingAt}</p>
                    </div>
                    <ul className="space-y-3">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-3 border-b border-line/60 pb-3 text-sm text-bone/80"
                        >
                          <span className="h-1 w-1 rounded-full bg-bronze" aria-hidden />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

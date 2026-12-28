"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Instagram, Youtube, Linkedin } from "lucide-react";
import { site } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-line bg-ink">
      {/* CTA */}
      <section aria-label="Start a project" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px] text-center">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">
              Have a story to tell?
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif-display mx-auto mt-6 max-w-4xl text-5xl font-light leading-[1.02] tracking-tight text-bone md:text-7xl lg:text-8xl">
              Let&apos;s make something{" "}
              <em className="font-light italic text-bronze">worth remembering.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="group mt-12 inline-flex items-center gap-3 border border-bone/30 px-10 py-5 text-[11px] font-medium uppercase tracking-[0.3em] text-bone transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-ink"
            >
              Start a project
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Footer grid */}
      <div className="border-t border-line px-5 md:px-10">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-12 py-16 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2">
            <p className="font-serif-display text-2xl tracking-[0.3em] text-bone">
              NOCTIS
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ash">
              {site.description}
            </p>
            <div className="mt-6 flex gap-3">
              {site.socials.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-line text-bone/70 transition-all hover:border-bronze hover:text-bronze"
                >
                  {label === "Instagram" ? <Instagram size={16} /> : null}
                  {label === "Vimeo" ? <Youtube size={16} /> : null}
                  {label === "LinkedIn" ? <Linkedin size={16} /> : null}
                  {label === "Behance" ? <ArrowUpRight size={16} /> : null}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-bronze">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-line text-sm text-bone/70 transition-colors hover:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-bronze">
              Services
            </p>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              <li>Photography</li>
              <li>Film &amp; Motion</li>
              <li>Art Direction</li>
              <li>Post-Production</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-bronze">
              Studio
            </p>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-bone/70">
              <p>{site.address}</p>
              <p>
                <a href={`mailto:${site.email}`} className="link-line hover:text-bone">
                  {site.email}
                </a>
              </p>
              <p>{site.phone}</p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line px-5 md:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 py-6 text-[11px] uppercase tracking-[0.2em] text-ash md:flex-row">
          <p>© {new Date().getFullYear()} NOCTIS Studio. All rights reserved.</p>
          <p className="hidden md:block">Kuala Lumpur — Working worldwide</p>
          <button
            onClick={toTop}
            aria-label="Back to top"
            className="group flex items-center gap-2 text-bone/70 transition-colors hover:text-bronze"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center border border-line transition-colors group-hover:border-bronze">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

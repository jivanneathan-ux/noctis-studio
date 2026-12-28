"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Instagram, Linkedin, Youtube } from "lucide-react";
import { site } from "@/data/site";
import { PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  function toTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <footer className="bg-ink">
      <section
        aria-labelledby="footer-cta-title"
        className="corner-frame relative mx-5 my-5 flex min-h-[78vh] items-center justify-center overflow-hidden border border-line px-5 py-28 text-center md:mx-8 md:my-8 md:py-36"
      >
        <Image
          src="/images/design/footer-bokeh.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/45" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <Reveal>
            <SectionLabel
              number="REC"
              label="Have a story in mind?"
              center
              className="text-bone/65"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="footer-cta-title"
              className="font-serif-display mt-8 text-[clamp(4rem,8vw,8rem)] font-light leading-[0.82] tracking-[-0.04em] text-bone"
            >
              Let&apos;s make
              <br />
              something <em className="italic text-bronze">worth</em>
              <br />
              <em className="italic text-bronze">remembering.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-bone/70 md:text-base">
              A campaign, a film, a portrait series or just an idea worth
              exploring. Tell us what you are imagining.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <PillLink href="/contact" variant="light">
                Start a Conversation
              </PillLink>
              <PillLink href={`mailto:${site.email}`} variant="dark">
                {site.email}
              </PillLink>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="border-t border-line px-5 md:px-10">
        <div className="mx-auto flex max-w-[1800px] flex-col gap-8 py-8 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-serif-display text-xl tracking-[0.18em] text-bone"
          >
            <span className="h-2 w-2 rounded-full bg-ember" aria-hidden />
            NOCTIS
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[10px] uppercase tracking-[0.2em] text-ash transition-colors hover:text-bone"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {site.socials.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-bone/60 transition-colors hover:border-bronze hover:text-bronze"
              >
                {label === "Instagram" ? <Instagram size={14} /> : null}
                {label === "Vimeo" ? <Youtube size={14} /> : null}
                {label === "LinkedIn" ? <Linkedin size={14} /> : null}
                {label === "Behance" ? <ArrowUpRight size={14} /> : null}
              </a>
            ))}
            <button
              onClick={toTop}
              aria-label="Back to top"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-line text-bone/70 transition-colors hover:border-bronze hover:text-bronze"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1800px] flex-col gap-2 border-t border-line py-5 text-[9px] uppercase tracking-[0.2em] text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NOCTIS Studio. All rights reserved.</p>
          <p>Kuala Lumpur — Working worldwide</p>
        </div>
      </div>
    </footer>
  );
}

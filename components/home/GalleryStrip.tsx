import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { galleryImages } from "@/data/testimonials";
import { PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function GalleryStrip() {
  return (
    <section
      id="recent-frames"
      aria-labelledby="recent-frames-title"
      className="border-b border-line bg-coal px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="07" label="Recent Frames" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="recent-frames-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl lg:text-8xl"
              >
                Moments <em className="italic text-bronze">between</em> the moments.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              A rolling collection of recent photographs. People, places, light and
              the everyday beauty we keep stopping for.
            </p>
            <div className="mt-6">
              <PillLink href="/work" variant="dark">
                Explore Photography
              </PillLink>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {galleryImages.map((frame, index) => (
            <Reveal
              key={frame.title}
              delay={index * 0.05}
              className={index % 3 === 1 ? "lg:pt-16" : ""}
            >
              <Link href="/work" className="group block" aria-label={`Explore ${frame.title}`}>
                <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-smoke">
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="editorial-image object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/10" />
                  <span className="absolute left-5 top-5 text-[9px] uppercase tracking-[0.22em] text-bone/70">
                    FR {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-bone/30 bg-ink/20 text-bone opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
                  <div>
                    <h3 className="font-serif-display text-3xl font-light text-bone transition-colors group-hover:text-bronze">
                      {frame.title}
                    </h3>
                    <p className="mt-2 text-[9px] uppercase tracking-[0.22em] text-ash">
                      {frame.category}
                    </p>
                  </div>
                  <span className="pt-1 text-[9px] tracking-[0.18em] text-ash">
                    {String(index + 1).padStart(2, "0")} / 06
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

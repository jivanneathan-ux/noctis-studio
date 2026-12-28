import Image from "next/image";
import Link from "next/link";
import { PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

const frames = [
  { src: "/images/design/gallery-night.jpg", alt: "A car on a wet city street at night", label: "FR 01", className: "md:w-full" },
  { src: "/images/design/gallery-alley.jpg", alt: "A lantern-lit alley after rain", label: "FR 02", className: "md:ml-auto md:w-[86%]" },
  { src: "/images/work/night-drive.jpg", alt: "Night drive through the city", label: "FR 03", className: "md:w-full" },
  { src: "/images/work/salt-and-smoke.jpg", alt: "A quiet portrait in sea fog", label: "FR 04", className: "md:ml-auto md:w-[76%]" },
  { src: "/images/gallery/gallery-1.jpg", alt: "Atmospheric landscape in early light", label: "FR 05", className: "md:w-full" },
];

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

        <div className="mt-14 space-y-8 md:mt-20 md:space-y-12">
          {frames.map((frame, index) => (
            <Reveal key={frame.label} delay={index * 0.04}>
              <Link
                href="/work"
                className={`group relative block aspect-[16/10] overflow-hidden bg-smoke md:aspect-[2/1] ${frame.className}`}
                aria-label={`Explore ${frame.label}`}
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  fill
                  sizes="(min-width: 1800px) 1800px, 100vw"
                  className="img-zoom editorial-image object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/10" />
                <span className="absolute left-5 top-5 text-[9px] uppercase tracking-[0.22em] text-bone/60 md:left-7 md:top-7">
                  {frame.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

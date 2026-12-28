import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Editorial";

export default function BehindTheScenes() {
  return (
    <section
      aria-label="Behind the scenes"
      className="border-b border-line bg-ink px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <Reveal>
          <SectionLabel number="02" label="Behind the Scenes" />
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="corner-frame relative aspect-[4/5] overflow-hidden bg-smoke">
              <Image
                src="/images/design/studio-bts.jpg"
                alt="Camera operator working in red light on a film set"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="editorial-image object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 border border-bone/20 bg-ink/55 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-bone/80 backdrop-blur-sm">
                BTS — Lisbon, 2026
              </span>
            </div>
          </Reveal>
          <div className="flex flex-col justify-end lg:col-span-7 lg:pb-8">
            <Reveal delay={0.12}>
              <p className="max-w-sm text-sm leading-relaxed text-ash lg:ml-auto">
                The camera is only part of the story. The pauses, the light and the
                people between frames are where the work really begins.
              </p>
              <p className="mt-6 text-[9px] uppercase tracking-[0.24em] text-bone/45 lg:text-right">
                On set / Lisbon / 2026
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

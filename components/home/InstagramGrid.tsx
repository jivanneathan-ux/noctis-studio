import Image from "next/image";
import { Instagram } from "lucide-react";
import { projects } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function InstagramGrid() {
  return (
    <section aria-labelledby="instagram-title" className="border-t border-line bg-coal px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div id="instagram-title">
            <SectionHeading label="On Instagram" title={<>Follow the <em className="italic text-bronze">process.</em></>} />
          </div>
          <Reveal delay={0.15}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-bone/80 transition-colors hover:text-bronze"
            >
              <Instagram size={15} /> @noctis.studio
            </a>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 4) * 0.08}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} on Instagram`}
                className="img-zoom group relative block aspect-square overflow-hidden bg-charcoal"
              >
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram size={22} className="text-bone" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

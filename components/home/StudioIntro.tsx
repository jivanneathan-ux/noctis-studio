import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function StudioIntro() {
  return (
    <section aria-labelledby="studio-intro-title" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 lg:pr-16">
          <div id="studio-intro-title">
            <SectionHeading
              label="The studio"
              title={<>An independent eye,<br />a <em className="italic text-bronze">quiet obsession.</em></>}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/75">
              NOCTIS is a photography and film studio based in Kuala Lumpur,
              working with ambitious brands and independent people around the world.
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-ash">
              We believe the most lasting images come from restraint: a considered
              idea, honest light, and enough time to find the moment that was always there.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-3 border-b border-bone/30 pb-2 text-[11px] font-medium uppercase tracking-[0.25em] text-bone transition-colors hover:border-bronze hover:text-bronze"
            >
              Meet the studio
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <ParallaxImage
              src="/images/studio.jpg"
              alt="A cinema camera and softbox lights inside the NOCTIS studio"
              className="aspect-[4/5] bg-charcoal lg:aspect-[5/6]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[10px] uppercase tracking-[0.25em] text-ash">
              <span>Behind the scenes</span>
              <span className="text-bronze">Kuala Lumpur / 03.12</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

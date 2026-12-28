import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import ServiceAccordion from "@/components/ui/ServiceAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function ServicesPreview() {
  return (
    <section aria-labelledby="services-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div id="services-title">
              <SectionHeading
                label="What we do"
                title={<>From first thought<br />to <em className="italic text-bronze">final frame.</em></>}
              />
            </div>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-sm leading-relaxed text-ash">
                One studio, four disciplines. We shape the idea, make the images,
                and finish every detail in-house.
              </p>
              <Link
                href="/services"
                className="group mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-bone/80 transition-colors hover:text-bronze"
              >
                Explore services
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <ServiceAccordion services={services} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

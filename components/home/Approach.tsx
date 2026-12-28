import { processSteps } from "@/data/services";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Approach() {
  return (
    <section aria-labelledby="approach-title" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div id="approach-title">
          <SectionHeading
            label="Our approach"
            title={<>Less noise.<br /><em className="italic text-bronze">More meaning.</em></>}
          />
        </div>
        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {processSteps.slice(0, 3).map((step, index) => (
            <Reveal key={step.number} delay={index * 0.12} className="h-full">
              <article className="h-full bg-coal p-7 transition-colors duration-500 hover:bg-charcoal md:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-serif-display text-sm italic text-bronze">{step.number}</span>
                  <span className="h-px w-12 bg-line" aria-hidden />
                </div>
                <h3 className="font-serif-display mt-12 text-4xl font-light text-bone">{step.title}</h3>
                <p className="mt-5 text-sm leading-relaxed text-ash">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

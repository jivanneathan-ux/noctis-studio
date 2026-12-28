import { testimonials } from "@/data/testimonials";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div id="testimonials-title">
            <SectionHeading
              label="Kind words"
              title={<>What it feels<br />like to <em className="italic text-bronze">work together.</em></>}
            />
          </div>
        </div>
        <div className="lg:col-span-8 lg:pl-16">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}

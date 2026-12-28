import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a photography or film project with NOCTIS Studio in Kuala Lumpur. Tell us about your idea, timing and budget.",
  openGraph: {
    title: "Start a project — NOCTIS Studio",
    description: "Have a story to tell? Let's make something worth remembering.",
    images: ["/images/hero.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={<>Let&apos;s make<br />something <em className="italic text-bronze">real.</em></>}
        description="Tell us what you are imagining. We will reply with questions, possibilities and a clear next step."
        image="/images/hero.jpg"
        imageAlt="A photographer in a dark studio lit by warm light"
        meta="New business / Collaborations / Press"
      />

      <section aria-labelledby="contact-details" className="border-b border-line px-5 md:px-10">
        <div className="mx-auto grid max-w-[1600px] gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
            { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
            { icon: MapPin, label: "Studio", value: "Kuala Lumpur, Malaysia" },
            { icon: Clock, label: "Hours", value: "Mon—Fri / 09:00—18:00 MYT" },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex gap-4">
              <Icon size={17} className="mt-1 shrink-0 text-bronze" aria-hidden />
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-ash">{label}</p>
                {href ? (
                  <a href={href} className="link-line mt-2 block text-sm text-bone/80">{value}</a>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-bone/80">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="enquiry-title" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div id="enquiry-title">
              <SectionHeading label="Project enquiry" title={<>A few details<br />to <em className="italic text-bronze">get us started.</em></>} />
            </div>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-sm leading-relaxed text-ash">
                The more you share about the idea, the more useful our first conversation can be.
                We usually reply within two working days.
              </p>
              <div className="mt-10 border-t border-line pt-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-bronze">Studio address</p>
                <address className="mt-3 max-w-xs text-sm not-italic leading-relaxed text-bone/70">
                  {site.address}
                </address>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

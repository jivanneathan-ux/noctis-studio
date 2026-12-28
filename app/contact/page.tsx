import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a photography or film project with NOCTIS Studio in Lisbon. Tell us about your idea, timing and budget.",
  openGraph: {
    title: "Start a project — NOCTIS Studio",
    description: "Have a story to tell? Let's make something worth remembering.",
    images: ["/images/reference/studio/red-frame.webp"],
  },
};

const steps = [
  {
    number: "01",
    title: "Send your brief",
    text: "Tell us about the project, timing and the budget range you have in mind.",
  },
  {
    number: "02",
    title: "Discovery call",
    text: "We reply within two working days to set up a short call and ask the right questions.",
  },
  {
    number: "03",
    title: "Proposal",
    text: "You receive a clear scope, schedule and estimate before anything is booked.",
  },
];

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "General", value: site.email, href: `mailto:${site.email}` },
    { icon: Mail, label: "New Projects", value: site.projectsEmail, href: `mailto:${site.projectsEmail}` },
    { icon: MapPin, label: "Studio", value: "Lisbon · Portugal" },
    { icon: Clock, label: "Availability", value: "Worldwide" },
  ];

  return (
    <>
      <PageHero
        label="Contact"
        title={<>Let&apos;s make<br />something <em className="italic text-bronze">worth remembering.</em></>}
        description="A campaign, a film, a portrait series or just an idea worth exploring. Tell us what you are imagining."
        image="/images/reference/studio/red-frame.webp"
        imageAlt="A camera monitor glowing red during a NOCTIS production"
        meta="New business / Collaborations / Press"
      />

      <section aria-labelledby="contact-details" className="border-b border-line px-5 md:px-10">
        <h2 id="contact-details" className="sr-only">Contact details</h2>
        <div className="mx-auto grid max-w-[1600px] gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {details.map(({ icon: Icon, label, value, href }) => (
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

      <section aria-labelledby="contact-process" className="border-b border-line bg-coal px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div id="contact-process">
            <SectionHeading label="How It Works" title={<>A short brief is all we need <em className="italic text-bronze">to begin.</em></>} />
          </div>
          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="h-full">
                <article className="h-full bg-coal p-7 md:p-9">
                  <span className="font-serif-display text-sm italic text-bronze">{step.number}</span>
                  <h3 className="font-serif-display mt-10 text-3xl font-light text-bone">{step.title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-ash">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="enquiry-title" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div id="enquiry-title">
              <SectionHeading label="Project Inquiry" title={<>A few details<br />to <em className="italic text-bronze">get us started.</em></>} />
            </div>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-sm leading-relaxed text-ash">
                The more you share about the idea, the more useful our first conversation can be.
                We usually reply within two working days.
              </p>
              <div className="mt-10 border-t border-line pt-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-bronze">Now booking</p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-bone/70">
                  Lisbon · Portugal / Available worldwide
                </p>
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

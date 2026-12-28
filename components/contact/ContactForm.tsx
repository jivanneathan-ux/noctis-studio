"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";

export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const company = String(data.get("company") || "");
    const service = String(data.get("service") || "");
    const budget = String(data.get("budget") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Project enquiry from ${name}${company ? ` — ${company}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\nService: ${service || "—"}\nBudget: ${budget || "—"}\n\n${message}`
    );
    setOpened(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "mt-2 w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base text-bone outline-none transition-colors placeholder:text-ash/70 focus:border-bronze";
  const labelClass = "text-[10px] font-medium uppercase tracking-[0.25em] text-ash";

  return (
    <form
      onSubmit={handleSubmit}
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
      className="space-y-8"
      aria-label="Project enquiry form"
    >
      <div className="grid gap-8 md:grid-cols-2">
        <label className={labelClass}>
          Your name <span className="text-bronze">*</span>
          <input required name="name" autoComplete="name" placeholder="Jane Doe" className={fieldClass} />
        </label>
        <label className={labelClass}>
          Email address <span className="text-bronze">*</span>
          <input required type="email" name="email" autoComplete="email" placeholder="jane@company.com" className={fieldClass} />
        </label>
        <label className={labelClass}>
          Company / brand
          <input name="company" autoComplete="organization" placeholder="Your company" className={fieldClass} />
        </label>
        <label className={labelClass}>
          What do you need?
          <select name="service" defaultValue="" className={`${fieldClass} appearance-none`}>
            <option value="" className="bg-ink">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.title} className="bg-ink">{service.title}</option>
            ))}
            <option value="Something else" className="bg-ink">Something else</option>
          </select>
        </label>
      </div>
      <label className={labelClass}>
        Approximate budget
        <select name="budget" defaultValue="" className={`${fieldClass} appearance-none`}>
          <option value="" className="bg-ink">Select a range</option>
            <option value="Not sure yet" className="bg-ink">Not sure yet</option>
            <option value="Under €5,000" className="bg-ink">Under €5,000</option>
            <option value="€5,000 — €15,000" className="bg-ink">€5,000 — €15,000</option>
            <option value="€15,000 — €30,000" className="bg-ink">€15,000 — €30,000</option>
            <option value="€30,000+" className="bg-ink">€30,000+</option>
        </select>
      </label>
      <label className={labelClass}>
        Tell us about the project <span className="text-bronze">*</span>
        <textarea required name="message" rows={5} placeholder="The idea, the timing, the feeling you are after…" className={`${fieldClass} resize-y`} />
      </label>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          className="group inline-flex w-fit items-center gap-3 bg-bone px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:bg-bronze"
        >
          Send enquiry
          <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-ash">
          Submitting opens your email app with this brief pre-filled. Prefer email?{" "}
          <a href={`mailto:${site.email}`} className="text-bone/80 underline decoration-line underline-offset-4 hover:text-bronze">
            {site.email}
          </a>
        </p>
      </div>
      {opened && (
        <p role="status" className="flex items-center gap-2 border border-bronze/30 bg-bronze/5 px-4 py-3 text-sm text-bone/80">
          <Check size={15} className="text-bronze" /> Your email app should open now. You can also write to us directly.
        </p>
      )}
    </form>
  );
}

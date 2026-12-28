import { site } from "@/data/site";

export default function Clients() {
  const items = [...site.clients, ...site.clients];
  return (
    <section aria-label="Selected clients" className="border-y border-line py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="mb-8 text-center text-[10px] uppercase tracking-[0.35em] text-ash">
          Trusted by considered brands
        </p>
      </div>
      <div className="mask-fade-x overflow-hidden" aria-label="Client logos">
        <div className="flex w-max animate-marquee items-center gap-16 pr-16 md:gap-24 md:pr-24">
          {items.map((client, index) => (
            <span
              key={`${client}-${index}`}
              aria-hidden={index >= site.clients.length}
              className="whitespace-nowrap font-serif-display text-xl tracking-[0.18em] text-bone/50 transition-colors hover:text-bronze md:text-2xl"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

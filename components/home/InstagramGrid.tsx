import Image from "next/image";
import { Instagram } from "lucide-react";
import { site } from "@/data/site";
import { PillLink, SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

const images = [
  { src: "/images/design/salt-shadow.jpg", alt: "Close portrait study" },
  { src: "/images/design/ember-hours.jpg", alt: "Warm editorial portrait" },
  { src: "/images/design/velvet-static.jpg", alt: "Veiled portrait in shadow" },
  { src: "/images/design/hero.jpg", alt: "Red fabric movement study" },
  { src: "/images/design/gallery-alley.jpg", alt: "Dark portrait in low light" },
];

export default function InstagramGrid() {
  const instagram = site.socials.find((social) => social.label === "Instagram");
  return (
    <section
      id="instagram"
      aria-labelledby="instagram-title"
      className="border-b border-line bg-coal px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="10" label="Follow the Process" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="instagram-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl lg:text-8xl"
              >
                See what happens<br />
                <em className="italic text-bronze">between the shots.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4 lg:justify-self-end">
            <PillLink href={instagram?.href ?? "https://instagram.com"} external variant="dark">
              @noctis.studio
            </PillLink>
          </Reveal>
        </div>
      </div>
      <div className="mx-auto mt-14 grid max-w-[1800px] grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-20 lg:grid-cols-5 lg:gap-4">
        {images.map((image, index) => (
          <Reveal key={image.src} delay={index * 0.05}>
            <a
              href={instagram?.href ?? "https://instagram.com"}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${image.alt} on Instagram`}
              className="group relative block aspect-square overflow-hidden bg-smoke"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="img-zoom editorial-image object-cover"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-ink/40 text-bone/80 backdrop-blur-sm transition-colors group-hover:bg-bronze group-hover:text-ink">
                <Instagram size={13} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

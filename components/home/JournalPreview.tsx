import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/journal";
import { SectionLabel } from "@/components/ui/Editorial";
import Reveal from "@/components/ui/Reveal";

export default function JournalPreview() {
  const featured = ["the-weight-of-shadow", "chasing-blue-hour", "notes-from-reykjavik"]
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article !== undefined);

  return (
    <section
      id="journal"
      aria-labelledby="journal-title"
      className="border-b border-line bg-ink px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1800px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel number="09" label="From the Journal" />
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="journal-title"
                className="font-serif-display mt-6 text-5xl font-light leading-[0.92] tracking-[-0.035em] text-bone md:text-7xl lg:text-8xl"
              >
                Notes from <em className="italic text-bronze">behind the frame.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              Process, light, locations and the thinking behind the work.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line lg:mt-20">
          {featured.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.05}>
              <Link
                href={`/journal/${article.slug}`}
                className="group grid gap-6 border-b border-line py-8 md:grid-cols-[110px_1fr_180px] md:items-center md:gap-8 md:py-10"
              >
                <div className="flex gap-4 text-[9px] uppercase tracking-[0.2em] text-ash md:flex-col md:gap-2">
                  <span className="text-bone/60">{article.tags[0]}</span>
                  <span>{article.readTime}</span>
                </div>
                <div>
                  <h3 className="font-serif-display text-4xl font-light leading-none text-bone transition-colors group-hover:text-bronze md:text-5xl">
                    {article.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-xs leading-relaxed text-ash md:text-sm">
                    {article.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-4 md:justify-end">
                  <div className="relative aspect-[4/3] w-32 overflow-hidden bg-smoke md:w-full">
                    <Image
                      src={article.cover}
                      alt=""
                      fill
                      sizes="180px"
                      className="img-zoom object-cover grayscale"
                    />
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-bone/60 transition-all group-hover:border-bronze group-hover:bg-bronze group-hover:text-ink">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

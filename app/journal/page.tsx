import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import JournalCard from "@/components/ui/JournalCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { articles } from "@/data/journal";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on photography, film, direction and the craft of looking — from the NOCTIS studio journal.",
  openGraph: {
    title: "The NOCTIS Journal",
    description: "Notes on light, craft and looking.",
    images: ["/images/journal/journal-1.jpg"],
  },
};

export default function JournalPage() {
  const [featured, ...rest] = articles;
  return (
    <>
      <PageHero
        label="Journal"
        title={<>Notes from<br /><em className="italic text-bronze">the darkroom.</em></>}
        description="Essays, process notes and observations on photography, film and the people behind the frame."
        image="/images/reference/journal/weight-of-shadow.webp"
        imageAlt="A single spotlight cutting through a dark studio"
        meta={`${articles.length} stories and counting`}
      />

      <section aria-labelledby="featured-article" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div id="featured-article">
            <SectionHeading label="Featured story" title={<>Start with<br /><em className="italic text-bronze">this one.</em></>} />
          </div>
          <Reveal delay={0.1}>
            <Link href={`/journal/${featured.slug}`} className="group mt-14 grid gap-8 border border-line bg-coal p-4 transition-colors hover:border-bronze/40 md:grid-cols-2 md:p-5">
              <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-auto md:min-h-[430px]">
                <Image src={featured.cover} alt={featured.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-4 md:p-10">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-ash">
                  <span>{featured.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTime}</span>
                </div>
                <h2 className="font-serif-display mt-5 text-4xl font-light leading-tight text-bone transition-colors group-hover:text-bronze md:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-5 leading-relaxed text-ash">{featured.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-bone/80 transition-colors group-hover:text-bronze">
                  Read the story <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-label="More journal articles" className="border-t border-line px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading label="More to read" title={<>Notes on the <em className="italic text-bronze">craft.</em></>} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {rest.map((article, index) => (
              <JournalCard key={article.slug} article={article} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

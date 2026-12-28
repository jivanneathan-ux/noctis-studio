import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/data/journal";
import JournalCard from "@/components/ui/JournalCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function JournalPreview() {
  return (
    <section aria-labelledby="journal-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div id="journal-title">
            <SectionHeading
              label="Journal"
              title={<>Notes on light,<br />craft and <em className="italic text-bronze">looking.</em></>}
            />
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/journal"
              className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-bone/80 transition-colors hover:text-bronze"
            >
              Read the journal
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((article, index) => (
            <JournalCard key={article.slug} article={article} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

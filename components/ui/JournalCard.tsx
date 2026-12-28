import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/data/journal";
import Reveal from "./Reveal";

interface JournalCardProps {
  article: Article;
  index?: number;
}

export default function JournalCard({ article, index = 0 }: JournalCardProps) {
  return (
    <Reveal delay={index * 0.1} className="h-full">
      <Link
        href={`/journal/${article.slug}`}
        className="group flex h-full flex-col border border-line bg-coal transition-colors duration-500 hover:border-bronze/40"
        aria-label={article.title}
      >
        <div className="img-zoom relative aspect-[16/10] overflow-hidden">
          <Image
            src={article.cover}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="text-[10px] uppercase tracking-[0.3em] text-ash">
            {article.date} — {article.readTime}
          </p>
          <h3 className="font-serif-display mt-3 text-2xl font-light leading-snug text-bone transition-colors duration-300 group-hover:text-bronze">
            {article.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ash">
            {article.excerpt}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-bone/80 transition-colors group-hover:text-bronze">
            Read article
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

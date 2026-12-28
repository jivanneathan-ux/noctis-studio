import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { articles, getArticle, getArticleStaticParams } from "@/data/journal";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: `${article.title} — NOCTIS Journal`,
      description: article.excerpt,
      images: [article.cover],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const nextArticle = articles[(currentIndex + 1) % articles.length];

  return (
    <article>
      <PageHero
        label="Journal / Notes"
        title={article.title}
        description={article.excerpt}
        image={article.cover}
        imageAlt={article.title}
        meta={`${article.date} / ${article.readTime}`}
      />

      <div className="border-b border-line px-5 md:px-10">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 py-7 text-[10px] uppercase tracking-[0.25em] text-ash md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <span>Words by <span className="text-bone/80">{article.author}</span></span>
            <span className="flex items-center gap-2"><Clock size={13} /> {article.readTime}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="border border-line px-3 py-1 text-bronze">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <section aria-label="Article body" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-3xl">
          {article.content.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.06}>
              <p className={`mb-8 text-lg leading-[1.9] text-bone/75 ${index === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-bronze" : ""}`}>
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal>
            <div className="mt-12 border-t border-line pt-8">
              <p className="font-serif-display text-2xl italic text-bone">“Make the image mean something.”</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-ash">A note from the studio</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Article cover" className="px-5 pb-24 md:px-10 md:pb-36">
        <div className="relative mx-auto aspect-[16/9] max-w-[1600px] overflow-hidden bg-charcoal">
          <Image src={article.cover} alt={article.title} fill sizes="100vw" className="object-cover" />
        </div>
      </section>

      <section aria-label="Next article" className="border-t border-line px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <Link href={`/journal/${nextArticle.slug}`} className="group flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">Next story</p>
              <h2 className="font-serif-display mt-4 max-w-3xl text-4xl font-light leading-tight text-bone transition-colors group-hover:text-bronze md:text-6xl">
                {nextArticle.title}
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-bone/70 transition-colors group-hover:text-bronze">
              Continue reading <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="/journal" className="group mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-ash transition-colors hover:text-bronze">
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> Back to journal
          </Link>
        </div>
      </section>
    </article>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { allProjects, getNextProject, getProject } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.excerpt,
    openGraph: {
      title: `${project.title} — NOCTIS Studio`,
      description: project.excerpt,
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const nextProject = getNextProject(slug);

  return (
    <article>
      <PageHero
        label={project.category}
        title={project.title}
        description={project.excerpt}
        image={project.cover}
        imageAlt={`${project.title} — ${project.category}`}
        meta={`${project.year} / ${project.location}`}
      />

      <section aria-label="Project details" className="border-b border-line px-5 md:px-10">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-8 py-8 md:grid-cols-4 md:py-10">
          {[
            ["Client", project.client],
            ["Year", project.year],
            ["Location", project.location],
            ["Services", project.services.join(", ")],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[10px] uppercase tracking-[0.3em] text-bronze">{label}</p>
              <p className="mt-2 text-sm leading-relaxed text-bone/80">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="project-story" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">The story</p>
            <h2 id="project-story" className="font-serif-display mt-5 text-4xl font-light leading-tight text-bone md:text-5xl">
              Behind the <em className="italic text-bronze">image.</em>
            </h2>
            <Link
              href="/work"
              className="group mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-bone/70 transition-colors hover:text-bronze"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> All projects
            </Link>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {project.description.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.08}>
                <p className="mb-6 text-lg leading-relaxed text-bone/75 first:text-xl first:text-bone">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label={`${project.title} gallery`} className="px-5 pb-24 md:px-10 md:pb-36">
        <div className="mx-auto grid max-w-[1600px] gap-5 md:grid-cols-2">
          {project.gallery.map((src, index) => (
            <Reveal key={`${src}-${index}`} delay={index * 0.1} className={index === 0 ? "md:col-span-2" : ""}>
              <figure>
                <div className={`img-zoom relative overflow-hidden bg-charcoal ${index === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
                  <Image
                    src={src}
                    alt={`${project.title} — detail ${index + 1}`}
                    fill
                    sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[10px] uppercase tracking-[0.25em] text-ash">
                  {project.title} / Frame {String(index + 1).padStart(2, "0")}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {project.quote && (
        <section aria-label="Client testimonial" className="border-y border-line bg-coal px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Quote size={34} className="mx-auto text-bronze/60" aria-hidden />
            <Reveal>
              <blockquote className="font-serif-display mt-7 text-3xl font-light leading-snug text-bone md:text-5xl">
                “{project.quote.text}”
              </blockquote>
              <p className="mt-7 text-[11px] uppercase tracking-[0.25em] text-ash">{project.quote.author}</p>
            </Reveal>
          </div>
        </section>
      )}

      <section aria-label="Next project" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <Link href={`/work/${nextProject.slug}`} className="group grid items-center gap-8 border-t border-line pt-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">Next project</p>
              <h2 className="font-serif-display mt-4 text-5xl font-light text-bone transition-colors group-hover:text-bronze md:text-7xl">
                {nextProject.title}
              </h2>
              <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-ash">{nextProject.category}</p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-charcoal md:col-span-4">
              <Image src={nextProject.cover} alt={nextProject.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <ArrowRight className="hidden text-bronze md:block" size={28} />
          </Link>
        </div>
      </section>
    </article>
  );
}

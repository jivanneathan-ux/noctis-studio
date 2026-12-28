import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import Reveal from "./Reveal";

interface ProjectCardProps {
  project: Project;
  index: number;
  large?: boolean;
}

export default function ProjectCard({
  project,
  index,
  large = false,
}: ProjectCardProps) {
  return (
    <Reveal delay={(index % 2) * 0.12} className="h-full">
      <Link
        href={`/work/${project.slug}`}
        data-cursor="View"
        className="group block"
        aria-label={`${project.title} — ${project.category}`}
      >
        <div
          className={`img-zoom relative overflow-hidden bg-charcoal ${
            large ? "aspect-[4/5]" : "aspect-[3/4]"
          }`}
        >
          <Image
            src={project.cover}
            alt={`${project.title} — ${project.category}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-bone text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
          <span className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.3em] text-bone/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {project.year} — {project.location}
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
          <div>
            <h3 className="font-serif-display text-2xl font-light text-bone transition-colors duration-300 group-hover:text-bronze md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-ash">
              {project.category}
            </p>
          </div>
          <span className="font-serif-display text-sm italic text-ash">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

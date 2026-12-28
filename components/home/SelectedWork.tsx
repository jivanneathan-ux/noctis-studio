import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function SelectedWork() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div id="selected-work-title">
            <SectionHeading
              label="Selected work"
              title={<>Stories, lit with <em className="italic text-bronze">intent.</em></>}
            />
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.25em] text-bone/80 transition-colors hover:text-bronze"
            >
              View all projects
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
          {projects.map((project, index) => (
            <div key={project.slug} className={index % 3 === 1 ? "lg:pt-24" : ""}>
              <ProjectCard project={project} index={index} large={index === 0 || index === 5} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

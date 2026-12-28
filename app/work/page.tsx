import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import { allProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work / Portfolio",
  description:
    "Selected photography and film projects by NOCTIS Studio — fashion, architecture, product, automotive and documentary.",
  openGraph: {
    title: "Selected Work — NOCTIS Studio",
    description: `${allProjects.length} stories, lit with intent. Explore selected photography and film projects.`,
    images: ["/images/work/velvet-hour.jpg"],
  },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Portfolio"
        title={<>Selected work,<br /><em className="italic text-bronze">2023—2026.</em></>}
        description="A selection of campaigns, editorials and documentary stories made with clients who care about the details."
        image="/images/reference/projects/last-train-north.webp"
        imageAlt="A portrait detail from Last Train North"
        meta={`${String(allProjects.length).padStart(2, "0")} selected projects`}
      />
      <section aria-label="All projects" className="px-5 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <div className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
              <p className="text-[11px] uppercase tracking-[0.3em] text-bronze">The archive</p>
              <p className="max-w-md text-sm leading-relaxed text-ash">
                Each project begins with a different question. The answer is always in the light.
              </p>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
            {allProjects.map((project, index) => (
              <div key={project.slug} className={index % 3 === 1 ? "lg:pt-24" : ""}>
                <ProjectCard project={project} index={index} large={index === 0 || index === 5} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

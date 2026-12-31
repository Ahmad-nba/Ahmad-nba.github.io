import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { StatusLabel } from "./ui";
import { ZurisaleLogo } from "./ZurisaleLogo";

/** The large panel for the lead project. */
export function FeatureProject({ project }: { project: Project }) {
  return (
    <article className="grid bg-panel md:grid-cols-[56fr_44fr]">
      <div className="flex h-[300px] items-center justify-center bg-night md:h-[520px]">
        <ZurisaleLogo className="w-[min(72%,400px)]" />
      </div>
      <div className="flex flex-col justify-between gap-8 p-7 md:p-12">
        <div className="flex flex-col items-start gap-4">
          <StatusLabel status={project.status} />
          <h3 className="h2">{project.name}</h3>
          <p className="text-[19px] leading-normal">{project.summary}</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <p>{project.role}</p>
          <Link href={`/work/${project.slug}`} className="link">
            Read the {project.name} case study
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-5">
      {project.image && (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          className="h-[270px] w-full object-cover md:h-[clamp(300px,32vw,470px)]"
          style={{ objectPosition: project.slug === "manya" ? "100% 50%" : "50% 50%" }}
        />
      )}
      <div className="flex flex-col items-start gap-2.5">
        <StatusLabel status={project.status} />
        <h3 className="h3">{project.name}</h3>
        <p className="max-w-[560px]">{project.summary}</p>
        <p className="text-soft">{project.role}</p>
        <Link href={`/work/${project.slug}`} className="link">
          Read the {project.name} case study
        </Link>
      </div>
    </article>
  );
}

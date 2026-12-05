import { Link } from "react-router";
import type { Project } from "../data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-night-900/70 shadow-lg transition hover:-translate-y-1 hover:border-leaf-500/60 hover:shadow-leaf-500/10">
      <img
        src={project.image}
        alt={project.imageAlt}
        width={800}
        height={500}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover object-top"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-medium tracking-widest text-leaf-500 uppercase">{project.course}</p>
        <h3 className="font-display text-xl font-extrabold">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="flex-1 text-white/80">{project.teaser}</p>
        <span className="text-sm font-medium text-lime-400 group-hover:underline" aria-hidden="true">
          Read more →
        </span>
      </div>
    </article>
  );
}

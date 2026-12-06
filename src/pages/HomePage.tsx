import type { IconType } from "react-icons";
import {
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";
import { useDocumentTitle } from "../useDocumentTitle";

const skills: { name: string; icon?: IconType }[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "HTML", icon: SiHtml5 },
  { name: "Git & GitHub", icon: SiGithub },
  { name: "REST APIs" },
];

export function HomePage() {
  useDocumentTitle("Erik | Front-end Developer");

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:pt-28">
        <p className="mb-4 text-sm font-medium tracking-widest text-leaf-500 uppercase">
          Front-end developer
        </p>
        <h1 className="font-display text-4xl leading-tight font-extrabold sm:text-6xl">
          Hi, I&apos;m Erik<span className="text-leaf-500">.</span>
          <br />
          <span className="bg-linear-to-r from-leaf-500 to-lime-400 bg-clip-text text-transparent">
            I build for the web.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/80">
          I&apos;m a front-end development student at Noroff. The three projects
          below are from my second year, where I worked with React, Next.js and
          Tailwind CSS to build responsive websites and web apps.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="border border-white/30 px-6 py-3 font-medium transition hover:border-lime-400 hover:text-lime-400"
          >
            See my projects
          </a>
          <a
            href="https://github.com/evrlong"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/30 px-6 py-3 font-medium transition hover:border-lime-400 hover:text-lime-400"
          >
            GitHub ↗<span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-20"
        aria-labelledby="projects-heading"
      >
        <h2
          id="projects-heading"
          className="mb-8 font-display text-2xl font-extrabold sm:text-3xl"
        >
          Projects
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section
        className="border-t border-white/10 bg-night-950/40"
        aria-labelledby="skills-heading"
      >
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2
            id="skills-heading"
            className="mb-6 font-display text-2xl font-extrabold"
          >
            Tools
          </h2>
          <ul className="flex flex-wrap gap-3">
            {skills.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 border border-leaf-500/40 bg-night-900 px-4 py-2 text-sm"
              >
                {Icon && <Icon className="size-4" aria-hidden="true" />}
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

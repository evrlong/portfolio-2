import { ExternalLink } from "../components/ExternalLink";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";
import { useDocumentTitle } from "../useDocumentTitle";

const colors = [
  { name: "night-950", hex: "#050216", className: "bg-night-950" },
  { name: "night-900", hex: "#141228", className: "bg-night-900" },
  { name: "night-800", hex: "#1b173d", className: "bg-night-800" },
  { name: "night-700", hex: "#2a2558", className: "bg-night-700" },
  { name: "forest-700", hex: "#2e640f", className: "bg-forest-700" },
  { name: "forest-600", hex: "#3e8914", className: "bg-forest-600" },
  { name: "leaf-500", hex: "#3da35d", className: "bg-leaf-500" },
  { name: "lime-400", hex: "#b4f500", className: "bg-lime-400" },
  { name: "cyan-glow", hex: "#00fff2", className: "bg-cyan-glow" },
];

const tags = ["Next.js", "React 19", "Tailwind CSS 4"];

export function StyleGuidePage() {
  useDocumentTitle("Style guide | Erik");

  return (
    <article className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:py-16">
      <header>
        <p className="text-sm font-medium tracking-widest text-leaf-500 uppercase">Style guide</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Erik.DEV</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          The colors, fonts and components used across the portfolio. Every value here comes from the theme in
          index.css.
        </p>
      </header>

      <section aria-labelledby="colors-heading">
        <h2 id="colors-heading" className="mb-6 font-display text-2xl font-extrabold">
          Colors
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {colors.map((c) => (
            <li key={c.name} className="overflow-hidden border border-white/10">
              <div className={`h-20 ${c.className}`} aria-hidden="true" />
              <div className="bg-night-900/70 p-3 text-sm">
                <p className="font-medium">{c.name}</p>
                <p className="text-white/60">{c.hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type-heading">
        <h2 id="type-heading" className="mb-6 font-display text-2xl font-extrabold">
          Typography
        </h2>
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm text-white/60">Display, Orbitron 800</p>
            <p className="font-display text-4xl font-extrabold">Selected projects</p>
          </div>
          <div>
            <p className="mb-2 text-sm text-white/60">Heading, Orbitron 800, 2xl</p>
            <p className="font-display text-2xl font-extrabold">Tools</p>
          </div>
          <div>
            <p className="mb-2 text-sm text-white/60">Body, Roboto 400, lg</p>
            <p className="max-w-2xl text-lg leading-relaxed text-white/80">
              I build for the web. Front-end development student at Noroff, working with React, Next.js and Tailwind
              CSS.
            </p>
          </div>
          <div>
            <p className="mb-2 text-sm text-white/60">Eyebrow, Roboto 500, sm, uppercase</p>
            <p className="text-sm font-medium tracking-widest text-leaf-500 uppercase">Front-end developer</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="buttons-heading">
        <h2 id="buttons-heading" className="mb-6 font-display text-2xl font-extrabold">
          Buttons and links
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <ExternalLink href="#style-guide">Primary</ExternalLink>
          <ExternalLink href="#style-guide" variant="secondary">
            Secondary
          </ExternalLink>
          <ExternalLink href="">Missing link</ExternalLink>
        </div>
      </section>

      <section aria-labelledby="tags-heading">
        <h2 id="tags-heading" className="mb-6 font-display text-2xl font-extrabold">
          Tags
        </h2>
        <ul className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <li key={t} className="bg-forest-700/40 px-3 py-1 text-sm text-white/90">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="card-heading">
        <h2 id="card-heading" className="mb-6 font-display text-2xl font-extrabold">
          Project card
        </h2>
        <div className="max-w-sm">
          <ProjectCard project={projects[0]} />
        </div>
      </section>
    </article>
  );
}

import { Link, useParams } from "react-router";
import { ExternalLink } from "../components/ExternalLink";
import { ShareButton } from "../components/ShareButton";
import { getProject, projects } from "../data/projects";
import { useDocumentTitle } from "../useDocumentTitle";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  useDocumentTitle(project ? `${project.title} | Erik` : "Not found | Erik");

  if (!project) return <NotFoundPage />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <Link to="/" className="text-sm text-white/70 hover:text-lime-400">
        ← All projects
      </Link>

      <header className="mt-6">
        <p className="text-sm font-medium tracking-widest text-leaf-500 uppercase">{project.course}</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-white/80">{project.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ExternalLink href={project.liveUrl}>View live site</ExternalLink>
          <ExternalLink href={project.readmeUrl} variant="secondary">
            Read the README on GitHub
          </ExternalLink>
        </div>
        <div className="mt-4">
          <ShareButton title={project.title} />
        </div>
      </header>

      <figure className="mt-10">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          className="w-full rounded-2xl border border-white/10 shadow-2xl"
        />
        <figcaption className="mt-3 text-center text-sm text-white/60">{project.caption}</figcaption>
      </figure>

      <section className="mt-10" aria-labelledby="tech-heading">
        <h2 id="tech-heading" className="sr-only">
          Technologies
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full bg-forest-700/40 px-3 py-1 text-sm text-white/90">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-10">
        {project.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-4 font-display text-2xl font-extrabold">{section.heading}</h2>
            {section.paragraphs.length > 0 && (<div className="space-y-4 leading-relaxed text-white/85">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>)}
            {section.list && (
              <ul className="mt-4 space-y-2">
                {section.list.map((item) => (
                  <li key={item} className="flex gap-3 text-white/85">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-leaf-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section>
          <h2 className="mb-4 font-display text-2xl font-extrabold">Improvements for Portfolio 2</h2>
          <ul className="space-y-4">
            {project.improvements.map((imp) => (
              <li key={imp.title} className="rounded-xl border border-white/10 bg-night-900/70 p-5">
                <h3 className="font-medium text-lime-400">{imp.title}</h3>
                <p className="mt-2 text-white/80">{imp.description}</p>
                {imp.commitUrl ? (
                  <a
                    href={imp.commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-cyan-glow hover:underline"
                  >
                    See the commit ↗<span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="mt-3 text-sm text-amber-300">TODO: add commit link</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <nav className="mt-16 border-t border-white/10 pt-8" aria-label="Next project">
        <p className="text-sm text-white/60">Next project</p>
        <Link
          to={`/projects/${next.slug}`}
          className="mt-1 inline-block font-display text-2xl font-extrabold hover:text-lime-400"
        >
          {next.title} →
        </Link>
      </nav>
    </article>
  );
}

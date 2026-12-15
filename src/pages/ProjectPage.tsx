import { Link, useParams } from "react-router";
import { ExternalLink } from "../components/ExternalLink";
import { ShareActions } from "../components/ShareActions";
import { getProject } from "../data/projects";
import { useDocumentTitle } from "../useDocumentTitle";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  useDocumentTitle(project ? `${project.title} | Erik` : "Not found | Erik");

  if (!project) return <NotFoundPage />;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <Link to="/" className="text-sm text-white/70 hover:text-lime-400">
        ← All projects
      </Link>

      <header className="mt-6">
        <p className="text-sm font-medium tracking-widest text-leaf-500 uppercase">
          {project.course}
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-white/80">{project.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ExternalLink href={project.liveUrl}>View live site</ExternalLink>
          <ExternalLink href={project.readmeUrl} variant="secondary">
            Read the README on GitHub
          </ExternalLink>
        </div>

        <div className="mt-4">
          <ShareActions
            path={`/projects/${project.slug}`}
            title={project.title}
            text={project.teaser}
          />
        </div>
      </header>

      <figure className="mt-10">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          className="w-full border border-white/10 shadow-2xl"
        />
        <figcaption className="mt-3 text-center text-sm text-white/60">
          {project.caption}
        </figcaption>
      </figure>

      <section className="mt-10" aria-labelledby="tech-heading">
        <h2 id="tech-heading" className="sr-only">
          Technologies
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="bg-forest-700/40 px-3 py-1 text-sm text-white/90"
            >
              {t}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 space-y-10">
        {project.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-4 font-display text-2xl font-extrabold">
              {section.heading}
            </h2>
            {section.paragraphs.length > 0 && (
              <div className="space-y-4 leading-relaxed text-white/85">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            {section.list && (
              <ul className="mt-4 space-y-2">
                {section.list.map((item) => (
                  <li key={item} className="flex gap-3 text-white/85">
                    <span
                      className="mt-2 size-2 shrink-0 bg-leaf-500"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {project.improvement && (
          <section>
            <h2 className="mb-4 font-display text-2xl font-extrabold">
              Improvement
            </h2>
            <p className="leading-relaxed text-white/85">
              {project.improvement.description}
            </p>
            <div className="mt-4">
              <ExternalLink
                href={project.improvement.commitUrl}
                variant="secondary"
              >
                View the commit on GitHub
              </ExternalLink>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

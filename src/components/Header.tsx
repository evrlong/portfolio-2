import { useState } from "react";
import { Link, NavLink } from "react-router";
import { projects } from "../data/projects";

export function Header() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-lime-400 ${
      isActive ? "text-leaf-500" : "text-white/80"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3" aria-label="Main">
        <Link to="/" className="font-display text-xl font-extrabold tracking-wider" onClick={() => setOpen(false)}>
          ERIK<span className="text-leaf-500">.</span>DEV
        </Link>

        <button
          type="button"
          className="rounded-md p-2 text-white md:hidden"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <ul
          id="main-menu"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 pt-3 md:flex md:w-auto md:flex-row md:items-center md:pt-0`}
        >
          <li>
            <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
              Home
            </NavLink>
          </li>
          {projects.map((p) => (
            <li key={p.slug}>
              <NavLink to={`/projects/${p.slug}`} className={linkClass} onClick={() => setOpen(false)}>
                {p.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

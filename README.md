# Portfolio 2 – Erik

My front-end portfolio for Noroff Portfolio 2. A multipage site with a home page that teases three projects and one article page per project.

[Live site](https://p0rtfolio2.netlify.app/projects/some-social)

## Built with

- [React 19](https://react.dev) + [React Router](https://reactrouter.com) (JavaScript framework)
- [Tailwind CSS 4](https://tailwindcss.com) (CSS framework)
- [Vite](https://vite.dev) + TypeScript

## Pages

- `/` – intro and teaser cards for the three projects
- `/projects/frameshop` – JavaScript Frameworks
- `/projects/auction-house` – Semester Project 2
- `/projects/some-social` – CSS Frameworks

All project content lives in `src/data/projects.ts`. Thumbnails go in `public/images/` (webp, under 200 KB).

## Getting started

```bash
npm install
npm run dev
```

Build for production with `npm run build`. The `public/_redirects` file makes page reloads work on Netlify.

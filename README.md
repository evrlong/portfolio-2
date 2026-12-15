# Portfolio 2

My front-end portfolio for Noroff Portfolio 2. A multipage site with a home page that presents three of my school projects, and one article page per project.

**Live demo:** [p0rtfolio2.netlify.app](https://p0rtfolio2.netlify.app/)

---

<img width="1008" height="607" alt="showcaseportfolio" src="https://github.com/user-attachments/assets/455766c1-5b17-4b52-903f-541377464320" />


## Description

The home page has a short introduction and a teaser card for each project. Each article page tells the story of one project, with an image and caption and links to the live demo and README.

- Home page with teaser cards for Frameshop, Auction House and SOME Social
- Article page per project: brief, what I built, how it works and what I learned
- Live demo and README links that open in a new tab
- Responsive layout with a mobile menu
- 404 page for unknown routes

## Built With

- [React 19](https://react.dev) and [React Router](https://reactrouter.com) (JavaScript framework)
- [Tailwind CSS 4](https://tailwindcss.com) (CSS framework)
- [Vite](https://vite.dev) and [TypeScript](https://www.typescriptlang.org)
- [React Icons](https://react-icons.github.io/react-icons/)
- Hosted on [Netlify](https://www.netlify.com)

## Getting Started

### Installing

1. Clone the repo:

```bash
git clone https://github.com/evrlong/portfolio-2.git
cd portfolio-2
```

2. Install the dependencies:

```bash
npm install
```

### Running

Start the development server:

```bash
npm run dev
```

Other scripts:

- `npm run build`: build for production into `dist/`
- `npm run preview`: preview the production build
- `npm run lint`: run oxlint

## Project Structure

```
src/
  components/   # header, footer, layout, project card
  pages/        # home, project article and 404 pages
  data/         # projects.ts holds all project content
public/
  images/       # project thumbnails (webp, under 200 KB)
  _redirects    # lets page reloads work on Netlify
```

## Contributing

This is a school project, but suggestions are welcome. Open an issue or a pull request so the change can be reviewed.

## Contact

[My GitHub profile](https://github.com/evrlong)

// All project content lives here. Anything marked TODO is a placeholder Erik must fill in.

export type Section = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Improvement = {
  title: string;
  description: string;
  /** Link to the commit (or PR) on GitHub. Empty string = not done yet. */
  commitUrl: string;
};

export type Project = {
  slug: string;
  course: string;
  title: string;
  /** 120–130 characters, shown on the home page card. */
  teaser: string;
  /** Short description shown under the title on the article page. */
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
  /** Empty string = placeholder, shows a warning on the page. */
  liveUrl: string;
  repoUrl: string;
  readmeUrl: string;
  tech: string[];
  sections: Section[];
  improvements: Improvement[];
};

export const projects: Project[] = [
  {
    slug: "frameshop",
    course: "JavaScript Frameworks",
    title: "Frameshop",
    teaser:
      "An online store built with Next.js and React, with product search, tag filters, a persistent cart and a full checkout flow.",
    description:
      "An e-commerce store built with Next.js, TanStack Query and Zustand for the JavaScript Frameworks course assignment.",
    image: "/images/frameshop.webp",
    imageAlt: "Frameshop product listing page with product cards and a search field",
    caption: "The Frameshop product listing, with search and tag filtering at the top.",
    liveUrl: "https://norshop.vercel.app/",
    repoUrl: "https://github.com/NoroffFEU/jsfw-2025-v1-erik-js-frameworks-ca",
    readmeUrl: "https://github.com/NoroffFEU/jsfw-2025-v1-erik-js-frameworks-ca#readme",
    tech: ["Next.js", "React 19", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS 4"],
    sections: [
      {
        heading: "The brief",
        paragraphs: [
          "The JavaScript Frameworks course asked us to build an online shop with a JavaScript framework of our choice, using the Noroff Online Shop API. The store needed a product list with search, a product page, a cart, a checkout success page and a contact form with validation.",
          "I chose Next.js with the App Router because I wanted to learn how a framework handles routing, layouts and data fetching for me, instead of wiring everything together by hand as I did in vanilla JavaScript.",
        ],
      },
      {
        heading: "What I built",
        paragraphs: [
          "Frameshop fetches all products from the API and lets the user search and filter them. Search is stored in the URL query, so a filtered list can be shared or reloaded without losing state.",
        ],
        list: [
          "Product listing with search through URL query parameters and tag filters",
          "Product detail page with price, discount, rating and reviews",
          "Cart where you can add, update and remove items, saved between visits with Zustand",
          "Checkout flow that clears the cart and confirms the order",
          "Contact form with client-side validation",
          "Toast messages when items are added to or removed from the cart",
          "Responsive header with a mobile menu",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Data fetching is handled by TanStack Query, which gives me caching, loading states and error states without writing them myself for every page. The cart and the toast messages are small Zustand stores, so any component can read or update them without passing props through the whole tree.",
          "The code is split by feature (cart, products, contact, toast) rather than by file type. Each feature keeps its own components, hooks and API calls together, which made the project easier to navigate as it grew.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "This was the project where React finally clicked for me. Thinking in components and state, instead of selecting and changing DOM elements, made the code shorter and easier to reason about.",
          "I also learned to separate server state (products from the API) from client state (the cart). Using the right tool for each kept the code simple.",
        ],
      },
    ],
    improvements: [
      {
        title: "TODO: improvement title",
        description:
          "TODO: Describe the improvement you made for Portfolio 2 (for example accessibility fixes, loading skeletons, better error messages or tests) and why.",
        commitUrl: "",
      },
    ],
  },
  {
    slug: "auction-house",
    course: "Semester Project 2",
    title: "Auction House",
    teaser:
      "An auction website where users register, list items for sale and bid on other listings with credits. Built with Tailwind CSS.",
    description:
      "A multi-page auction site built on the Noroff Auction API, where registered users list items and place bids with credits.",
    image: "/images/auction-house.webp",
    imageAlt: "Auction House listings page with item cards showing current bids and end dates",
    caption: "Active listings on Auction House, each showing the highest bid and when the auction ends.",
    liveUrl: "https://auctionhouze.netlify.app/",
    repoUrl: "https://github.com/evrlong/semester-project-2",
    readmeUrl: "https://github.com/evrlong/semester-project-2#readme",
    tech: ["HTML", "JavaScript (ES modules)", "Tailwind CSS 4", "Noroff Auction API", "ESLint", "Prettier", "Husky"],
    sections: [
      {
        heading: "The brief",
        paragraphs: [
          "Semester Project 2 was to build an auction website on top of the Noroff Auction API. Users with a stud.noroff.no email can register, get 1000 credits, create listings and bid on items from other users. Visitors who are not logged in can still browse and search listings.",
          "The project covered the whole process: planning in a Kanban board, designing a style guide and prototype, and building the site.",
        ],
      },
      {
        heading: "What I built",
        paragraphs: [
          "Auction House is a multi-page site with separate pages for the landing page, all listings, a single listing, creating and editing a listing, the user profile, and login and registration.",
        ],
        list: [
          "Register and log in with a Noroff student email",
          "Browse and search all active listings without logging in",
          "Create, edit and delete your own listings with title, description, media gallery and end date",
          "Place bids on other users' listings and see the bid history",
          "Profile page with avatar, credit balance, your listings and your wins",
          "A style guide page that documents the colors, fonts and components",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Every page has its own JavaScript module, with shared code for API calls, authentication and rendering in a shared folder. The access token and user data are stored in localStorage after login and sent with every request that needs authentication.",
          "Styling is done with Tailwind CSS 4, with theme values defined once and reused across all pages. ESLint, Prettier and Husky with lint-staged run on every commit, so the code stays consistent.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "This was the biggest project I had built on my own at that point. Planning the work in a Kanban board and building a style guide first saved me a lot of time later, because I did not have to make design decisions while coding.",
          "Setting up linting and formatting with Git hooks was new to me, and it is something I now use in every project.",
        ],
      },
    ],
    improvements: [
      {
        title: "TODO: improvement title",
        description:
          "TODO: Describe the improvement you made for Portfolio 2 (for example a live deploy, better README, mobile layout fixes or accessibility) and why.",
        commitUrl: "",
      },
    ],
  },
  {
    slug: "some-social",
    course: "CSS Frameworks",
    title: "SOME Social",
    teaser:
      "A social media client styled with Tailwind CSS. Users can register, log in, read the feed, search posts and view profiles.",
    description:
      "A responsive social media front end for the Noroff Social API, built to learn Tailwind CSS in the CSS Frameworks course.",
    image: "/images/some-social.webp",
    imageAlt: "SOME Social feed page with post cards, avatars and a search bar",
    caption: "The SOME Social feed, with posts from other users and a search bar at the top.",
    liveUrl: "https://evrlong-cssframe.netlify.app/",
    repoUrl: "https://github.com/evrlong/Year2-CSS",
    readmeUrl: "https://github.com/evrlong/Year2-CSS#readme",
    tech: ["HTML", "JavaScript (ES modules)", "Tailwind CSS 3", "Noroff Social API", "Prettier"],
    sections: [
      {
        heading: "The brief",
        paragraphs: [
          "The CSS Frameworks course asked us to style a social media client with a CSS framework. The focus was on learning the framework properly: responsive layouts, reusable components and a consistent look across all pages.",
          "I chose Tailwind CSS because the utility-first approach was new to me and I wanted to see how it compared to writing my own CSS.",
        ],
      },
      {
        heading: "What I built",
        paragraphs: [
          "SOME Social connects to the Noroff Social API and has pages for login, registration, the feed and user profiles.",
        ],
        list: [
          "Register and log in, with form validation",
          "Feed of posts from all users, with a load more button",
          "Search posts with a debounced search field",
          "Profile page with the user's details and their posts",
          "Shared navigation bar loaded on every page",
          "Responsive layout from mobile to desktop",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "The JavaScript is split into folders for API calls, authentication, page logic and DOM helpers. Each page loads only the module it needs. The search waits until the user stops typing before it filters, so the page does not re-render on every key press.",
          "All styling is done with Tailwind utility classes, compiled with the Tailwind CLI into one minified stylesheet.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Tailwind changed how I think about styling. Building small components with utility classes was faster than writing custom CSS, and the design stayed consistent because everything comes from the same spacing and color scale.",
          "It was also my first project where I split JavaScript into many small modules, which made the next projects much easier to structure.",
        ],
      },
    ],
    improvements: [
      {
        title: "TODO: improvement title",
        description:
          "TODO: Describe the improvement you made for Portfolio 2 (for example a proper README, removing node_modules from the repo, alt texts or a live deploy) and why.",
        commitUrl: "",
      },
    ],
  },
];

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug);
}

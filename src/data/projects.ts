export type Section = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Project = {
  slug: string;
  course: string;
  title: string;

  teaser: string;

  description: string;
  image: string;
  imageAlt: string;
  caption: string;

  liveUrl: string;
  repoUrl: string;
  readmeUrl: string;
  tech: string[];
  sections: Section[];
  improvement?: {
    description: string;
    commitUrl: string;
  };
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
    imageAlt:
      "Frameshop product listing page with product cards and a search field",
    caption:
      "The Frameshop product listing, with search and tag filtering at the top.",
    liveUrl: "https://norshop.vercel.app/",
    repoUrl: "https://github.com/NoroffFEU/jsfw-2025-v1-erik-js-frameworks-ca",
    readmeUrl:
      "https://github.com/NoroffFEU/jsfw-2025-v1-erik-js-frameworks-ca#readme",
    tech: [
      "Next.js",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS 4",
    ],
    improvement: {
      description:
        "Removed the underline from the total sum to improve its appearance. Next.js was also blocking images from plus.unsplash.com, because only static.noroff.dev was permitted. Both plus.unsplash.com and images.unsplash.com are now added to images.remotePatterns in next.config.ts.",
      commitUrl:
        "https://github.com/NoroffFEU/jsfw-2025-v1-erik-js-frameworks-ca/commit/df1cab505843dbbf31aa480b802a591cc74448cd",
    },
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
        heading: "What I've learned",
        paragraphs: [],
        list: [
          "Thinking in components and state instead of changing the DOM by hand",
          "Keeping server data (TanStack Query) separate from client state like the cart (Zustand)",
          "Routing and layouts with the Next.js App Router, and typing everything with TypeScript",
        ],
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
    imageAlt:
      "Auction House listings page with item cards showing current bids and end dates",
    caption:
      "Active listings on Auction House, each showing the highest bid and when the auction ends.",
    liveUrl: "https://auctionhouze.netlify.app/",
    repoUrl: "https://github.com/evrlong/semester-project-2",
    readmeUrl: "https://github.com/evrlong/semester-project-2#readme",
    tech: [
      "HTML",
      "JavaScript (ES modules)",
      "Tailwind CSS 4",
      "Noroff Auction API",
      "ESLint",
      "Prettier",
      "Husky",
    ],
    improvement: {
      description:
        "Added a local placeholder image and shared error handling. The placeholder is shown when images are missing or fail to load in listing cards, listing details, the gallery, profile pictures and the listing thumbnails on a profile.",
      commitUrl:
        "https://github.com/evrlong/semester-project-2/commit/502421cc8d4e78fd0ffe8b256ba68ecfd5027388",
    },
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
        heading: "What I've learned",
        paragraphs: [],
        list: [
          "Planning in a Kanban board and making a style guide before writing code",
          "Handling login with access tokens and protecting actions that need a user",
          "Keeping code consistent with ESLint, Prettier and Husky Git hooks",
        ],
      },
    ],
  },
  {
    slug: "some-social",
    course: "CSS Frameworks",
    title: "SOME Social",
    teaser:
      "Static social media pages styled with Tailwind CSS: a sign-up page, a feed and a profile, built mobile first for all screens.",
    description:
      "A responsive social media layout with a sign-up page, a feed and a profile page, built to learn Tailwind CSS in the CSS Frameworks course",
    image: "/images/some-social.webp",
    imageAlt: "SOME Social feed page with post cards, avatars and a search bar",
    caption:
      "The SOME Social feed, with posts from other users and a search bar at the top.",
    liveUrl: "https://evrlong-cssframe.netlify.app/",
    repoUrl: "https://github.com/evrlong/Year2-CSS",
    readmeUrl: "https://github.com/evrlong/Year2-CSS#readme",
    tech: ["HTML", "Tailwind CSS 3", "JavaScript"],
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
          "SOME Social is a set of static pages for a social media site: a sign-up page, a feed and a profile page. The content is example content, since the focus was on layout and styling.",
        ],
        list: [
          "Sign-up form with required fields and password rules",
          "Feed with post cards, a create post button, sort buttons and a search field",
          "Profile page with the user's details, followers and activity",
          "Navigation that shows which page you are on",
          "Hamburger menu on small screens",
          "Responsive layout from mobile to desktop",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Each page is plain HTML styled only with Tailwind utility classes. The only JavaScript is a small script that opens and closes the mobile menu.",
        ],
      },
      {
        heading: "What I've learned",
        paragraphs: [],
        list: [
          "Keeping a consistent look across pages by reusing the same Tailwind classes",
        ],
      },
    ],
  },
];

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug);
}

export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  liveUrl: string;
  sourceUrl?: string;
  accentColor: string;
}

export const projects: Project[] = [
  {
    id: "movies-website",
    name: "Movies Website",
    description:
      "A responsive movie discovery platform built with React that allows users to browse popular, top-rated, upcoming, and now-playing movies using the TMDB API.",
    image: "/movies.jpg",
    technologies: ["Next", "TypeScript", "Tailwind CSS", "API"],
    features: [" "],
    liveUrl: "https://movies-project-u4t2.vercel.app/",
    sourceUrl: "https://github.com/mohammed175397/movies-project",
    accentColor: "#2563eb",
  },

  {
    id: "landing-page",
    name: "landing page",
    description:
      "responsive landing page built with React and Tailwind CSS, featuring a clean and modern design, smooth scrolling, and interactive elements.",
    image: "/t.jpg",
    technologies: ["React", "TypeScript", "Tailwind CSS", "API"],
    features: [" "],
    liveUrl: "https://landing-page-red-alpha-18.vercel.app/",
    sourceUrl: "https://github.com/mohammed175397/movies-project",
    accentColor: "#2563eb",
  },

  {
    id: "travel-agency",
    name: "Travel-Agency",
    description:
      "A modern and responsive travel agency website designed to showcase destinations, travel packages, and services with a clean and user-friendly interface.",
    image: "/travel.jpg",
    technologies: ["React", "Tailwind CSS", "Clerk"],
    features: [
      "Hero with clear value proposition",
      "Feature showcase sections",
      "Pricing comparison table",
    ],
    liveUrl: "https://e-commerce-website-for-travel-agenc.vercel.app/",
    sourceUrl: "https://github.com/mohammed175397/website-for-travel-agency",
    accentColor: "#7c3aed",
  },
  {
    id: "E-commerce-website",
    name: "E-commerce website",
    description:
      "AA modern responsive e-commerce platform built with React, featuring product browsing, filtering, product details, and shopping cart functionality.",
    image: "/e.jpg",
    technologies: ["React", "Tailwind CSS", "API", "Axios"],
    features: [
      " ",
      // "Online reservation form",
      // "Google Maps integration",
      // "Optimized image gallery",
    ],
    liveUrl: "#",
    sourceUrl: "https://github.com/mohammed175397/E-commerce-project",
    accentColor: "#dc2626",
  },
];

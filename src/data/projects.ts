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
    technologies: ["React", "TypeScript", "Tailwind CSS", "API"],
    features: [
      "Real-time sales analytics",
      "Product inventory management",
      "Responsive data tables",
      "Dark & light mode support",
    ],
    liveUrl: "#",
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
    id: "landing-page",
    name: "Landing-Page",
    description:
      "A modern and responsive landing page for an installment payment service, designed to clearly communicate the service benefits and guide users toward taking action.",
    image: "/t.jpg",
    technologies: ["Html", "Css", "Js"],
    features: [
      "Drag-and-drop kanban boards",
      "Task filtering and search",
      "Persistent local storage",
      "Keyboard shortcuts",
    ],
    liveUrl: "https://landing-page-red-alpha-18.vercel.app/",
    sourceUrl: "https://github.com/mohammed175397/landing-page",
    accentColor: "#059669",
  },
  {
    id: "E-commerce-website",
    name: "E-commerce website",
    description:
      "AA modern responsive e-commerce platform built with React, featuring product browsing, filtering, product details, and shopping cart functionality.",
    image: "/e.jpg",
    technologies: ["React", "Tailwind CSS", "API", "Axios"],
    features: [
      "Interactive menu with categories",
      "Online reservation form",
      "Google Maps integration",
      "Optimized image gallery",
    ],
    liveUrl: "#",
    sourceUrl: "https://github.com/mohammed175397/E-commerce-project",
    accentColor: "#dc2626",
  },
];

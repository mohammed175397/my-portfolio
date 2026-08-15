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
      "A modern admin dashboard for managing products, orders, and analytics with real-time data visualization.",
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
    id: "saas-landing",
    name: "SaaS Landing Page",
    description:
      "A conversion-focused landing page for a SaaS product, designed to communicate value and drive sign-ups.",
    image: "/projects/saas.svg",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    features: [
      "Hero with clear value proposition",
      "Feature showcase sections",
      "Pricing comparison table",
      "Mobile-first responsive design",
    ],
    liveUrl: "#",
    sourceUrl: "#",
    accentColor: "#7c3aed",
  },
  {
    id: "task-manager",
    name: "Task Management App",
    description:
      "A clean, intuitive task manager with drag-and-drop boards, filters, and local persistence.",
    image: "/projects/tasks.svg",
    technologies: ["React", "TypeScript", "CSS Modules", "Local Storage"],
    features: [
      "Drag-and-drop kanban boards",
      "Task filtering and search",
      "Persistent local storage",
      "Keyboard shortcuts",
    ],
    liveUrl: "#",
    sourceUrl: "#",
    accentColor: "#059669",
  },
  {
    id: "restaurant-site",
    name: "Restaurant Website",
    description:
      "An elegant restaurant website with online menu, reservation system, and location integration.",
    image: "/projects/restaurant.svg",
    technologies: ["React", "Tailwind CSS", "REST API"],
    features: [
      "Interactive menu with categories",
      "Online reservation form",
      "Google Maps integration",
      "Optimized image gallery",
    ],
    liveUrl: "#",
    accentColor: "#dc2626",
  },
];

# Front-End Developer Portfolio

A modern, professional portfolio website built to attract freelance clients and showcase front-end development work.

## Tech Stack

- **React 19** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for development and builds

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customization

Update your personal information in `src/data/content.ts`:

- Name, email, and social links
- Navigation links
- Why work with me points
- Process steps

Update projects in `src/data/projects.ts` and services in `src/data/services.ts`.

Replace project preview images in `public/projects/` with your own screenshots.

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, SectionHeading
│   ├── sections/     # Page sections (Hero, About, etc.)
│   └── ui/           # Reusable UI components
├── data/             # Content and configuration
├── App.tsx
├── main.tsx
└── index.css
```

## Sections

- **Hero** — Client-focused headline with CTAs
- **About** — Value-driven introduction
- **Services** — What you offer and why it matters
- **Projects** — Portfolio showcase with project cards
- **Skills** — Technologies (subtle, non-dominant)
- **Why Work With Me** — Client benefits
- **Process** — Simple 5-step workflow
- **Contact** — Form and direct contact links

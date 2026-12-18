# Portfolio

Personal portfolio website for Joel John Varghese, built as a client-side single-page application with React, TypeScript, and Vite. Content is driven by typed data modules in `src/data/` and deployed as static assets to Firebase Hosting.

## Tech Stack

- **Frontend:** React 18, TypeScript, React Router, Tailwind CSS, Framer Motion, Radix UI, Lucide React, React Icons
- **Build & Tooling:** Vite, PostCSS, ESLint, Prettier
- **Hosting:** Firebase Hosting

## Core Features

- **Home & Overview:** Hero section with role summary, key highlights, bio, and categorized technical skills.
- **Experience Timeline:** Expandable work history cards with automatically calculated role durations and total experience.
- **Projects Showcase:** Project cards with tech tags, source/demo links, and availability notes for private repositories.
- **Contact Page:** Links to GitHub, LinkedIn, and LeetCode alongside a client-side contact form.

## Project Structure

```text
├── public/          # Static assets and headers
├── src/
│   ├── assets/      # Images and favicon
│   ├── components/  # Layout, navigation, and UI primitives
│   ├── data/        # Typed profile, experience, projects, and skills data
│   ├── lib/         # Utility helpers
│   └── pages/       # Route views (Home, Experience, Projects, Contact)
├── firebase.json    # Firebase Hosting configuration
├── index.html       # HTML entry point
└── vite.config.ts   # Vite build and alias configuration
```

## Quick Start

```bash
npm install
npm run dev
```

# Miloš Petrović — Junior Frontend Developer Portfolio

Portfolio website for a master's graduate seeking Junior Frontend Developer / Junior Web Developer opportunities. It presents professional internship experience, technical skills, academic work, and interactive browser demonstrations.

## Portfolio content

### Experience

Front-end Developer Intern at Shindiri Studio in Niš, Serbia (July 2025 – April 2026). Contributions included Smart TV application work with LightningJS 2/3 and Blits, React and TypeScript web interfaces, and third-party API integration.

### Technical skills

The portfolio groups skills by context:

- **Professional internship:** React, TypeScript, SolidJS, LightningJS 2/3, Blits, TanStack Query/Table, styled-components, Axios, REST APIs, TMDB REST API, Norigin Spatial Navigation, Tizen Studio, webOS TV CLI, and Git.
- **Master's project:** React, TypeScript, PHP, MariaDB, and SQL.
- **Additional practical familiarity:** JavaScript, HTML, CSS, and Python.

### EduScheduler — completed master's project

EduScheduler is a classroom reservation and scheduling web application with classroom selection, timetable viewing, reservation management, and administrative functionality. The original project uses a React/TypeScript frontend, PHP backend, and MariaDB 10.4 database.

The interactive portfolio widget is a separate React demonstration. It uses in-memory sample reservations and simulated conflicts; it does not connect to the original backend or database, and its bookings are not institutional records.

### Smart TV Navigation Demo — React

The portfolio demo is a React/TypeScript browser interface featuring TV-style navigation, virtual focus, keyboard and on-screen remote input, and an auto-scrolling sample movie carousel. It is not a LightningJS or SolidJS application, does not connect to TMDB, and does not run on TV hardware. Professional LightningJS and related Smart TV experience comes from the Shindiri Studio internship.

## Website features

- Responsive layout with desktop and mobile section navigation, active-section indication, and light/dark theme toggle.
- Keyboard-operable controls, visible focus, accessible dialog behavior, and live status announcements.
- Interactive EduScheduler reservation and conflict demo, Smart TV navigation demo, credential previews, and contact actions.

## Technologies used in this repository

| Area | Technologies |
| :--- | :--- |
| UI | React 19, React DOM 19 |
| Language | TypeScript 5.7 (strict compiler configuration) |
| Styling | Tailwind CSS 3.4 |
| Build and development | Vite 6, PostCSS, Autoprefixer |
| UI and class utilities | lucide-react, clsx, tailwind-merge |
| Testing | Vitest, React Testing Library, user-event, jest-dom, jsdom |
| Linting | ESLint 9 with TypeScript and React Hooks plugins |

## Project structure

- `src/components/` — page layout, experience and skills, credentials, and project demonstrations.
- `src/hooks/` — React state and interaction logic.
- `src/services/` — reusable domain logic, including reservation and TV focus behavior.
- `src/types/` — shared TypeScript contracts.
- `public/` — favicon, CV, and supporting documents.
- `docs/` — project and engineering documentation.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## Deployment and SEO

No production domain is configured in this repository. A canonical URL, absolute Open Graph image URL, and `sitemap.xml` should be added after the deployment domain is confirmed. The current metadata intentionally does not invent a domain.

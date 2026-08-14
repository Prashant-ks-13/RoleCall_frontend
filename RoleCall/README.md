# RoleCall

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)

RoleCall is a job board where companies post open roles and candidates browse and apply — built as a single-page React app with client-side routing, no backend required to run it locally.

## ✨ Features

- **Home** — hero banner, a personal profile tile (skeleton until you log in), a live tech-news widget, and an autoplaying carousel of featured jobs
- **Jobs** — paginated browsing of the full job listing
- **Add Job** — post a role through a validated form (predefined dropdowns for job type, work arrangement, and experience level)
- **About** — company timeline and candidate success stories, loaded from JSON
- **Login / Sign Up** — mock authentication that drives the homepage profile tile
- Responsive navbar with a live search bar and a mobile menu

## 🧱 Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) (Rolldown-powered build)
- [React Router](https://reactrouter.com/) for client-side routing
- [Tailwind CSS 4](https://tailwindcss.com/) for styling
- [Embla Carousel](https://www.embla-carousel.com/) for the sliding job/news carousels
- [react-icons](https://react-icons.github.io/react-icons/) for iconography

## 🚀 Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

| Command           | Description                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the dev server with HMR         |
| `npm run build`   | Build for production                  |
| `npm run preview` | Preview the production build locally  |
| `npm run lint`    | Run ESLint                            |

## 📁 Project Structure

```
src/
├── components/   # Reusable UI pieces (Navbar, Hero, JobCarousel, ...)
├── context/      # Auth context (mock, in-memory only)
├── data/         # Local JSON data for jobs, journey, and success stories
├── layouts/      # Shared page layout (navbar + footer)
└── pages/        # Routed pages
```

> **Note:** `src/data/*.json` is git-ignored in this repo. Several pages (Home, Jobs, About) import that data directly, so a fresh clone will need those files added back locally before `npm run dev` / `npm run build` will succeed.

## 🗺️ Routes

| Path        | Page                     |
| ----------- | ------------------------ |
| `/`         | Home                     |
| `/jobs`     | Browse jobs (paginated)  |
| `/add-job`  | Post a job               |
| `/about`    | About RoleCall           |
| `/login`    | Log in                   |
| `/signup`   | Sign up                  |
| `*`         | 404 / under construction |

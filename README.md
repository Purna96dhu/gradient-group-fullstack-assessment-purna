# Gradient Group Events

A modern event landing site built with React, Vite, TypeScript, Tailwind CSS, and shadcn/ui. It lists upcoming events and provides rich, themed detail pages powered by a Supabase Edge Function.

## Features
- Fast Vite + React 18 app with TypeScript
- Elegant UI using Tailwind CSS and shadcn/ui (Radix primitives)
- Themed design system with fonts and CSS variables
- Routing with `react-router-dom` (`/` and `/event/:eventSlug`)
- Data fetched from a Supabase Edge Function (`get-event`)
- Query state management via `@tanstack/react-query`

## Tech Stack
- React 18, TypeScript
- Vite 5
- Tailwind CSS 3, `tailwindcss-animate`
- shadcn/ui, Radix UI
- React Router 6
- TanStack Query 5
- Supabase JS SDK
- Lucide icons

## Prerequisites
- Node.js 18+ and npm

## Quick Start
- Install dependencies:  
  ```sh
  npm install
  ```
- Configure environment:  
  Create `.env` in the project root and set:
  ```ini
  VITE_SUPABASE_URL=<your_supabase_url>
  VITE_SUPABASE_PUBLISHABLE_KEY=<your_supabase_anon_key>
  ```
  Optional:
  ```ini
  VITE_SUPABASE_PROJECT_ID=<your_supabase_project_id>
  ```
- Start dev server (runs on `http://localhost:8080`):  
  ```sh
  npm run dev
  ```

## Scripts
- `npm run dev` — start Vite dev server on port `8080`
- `npm run build` — build production assets to `dist/`
- `npm run build:dev` — build in development mode
- `npm run preview` — preview the production build (Vite will print the URL, typically `http://localhost:4173`)
- `npm run lint` — run ESLint

## Environment
- Supabase client is initialized with:
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_PUBLISHABLE_KEY`
  Configure these in `.env`. Do not commit secrets.

## Project Structure
```
.
├─ src/
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ index.css
│  ├─ pages/
│  │  ├─ Index.tsx
│  │  └─ EventPage.tsx
│  ├─ components/
│  │  ├─ event/
│  │  │  ├─ EventNav.tsx
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ IntroSection.tsx
│  │  │  ├─ AgendaSection.tsx
│  │  │  ├─ SpeakersSection.tsx
│  │  │  ├─ DetailsSection.tsx
│  │  │  └─ FAQSection.tsx
│  │  └─ ui/  (shadcn/ui components)
│  ├─ integrations/supabase/
│  │  └─ client.ts
│  ├─ types/
│  │  └─ event.ts
│  └─ assets/
│     └─ hero-event.jpg
├─ supabase/
│  ├─ config.toml
│  └─ functions/
│     └─ get-event/
│        └─ index.ts
├─ index.html
├─ tailwind.config.ts
├─ vite.config.ts
└─ package.json
```

## Routing
- `/` — Upcoming events list (fetched from Supabase function)
- `/event/:eventSlug` — Event detail page with agenda, speakers, FAQs, and ticket section

## Data and API
- Supabase Edge Function `get-event` serves:
  - `GET /functions/v1/get-event` → list of events
  - `GET /functions/v1/get-event?slug=<slug>` → single event by slug (404 if not found)
  Configure your Supabase URL and key via `.env` to point the app at your project.

## Theming
- Global styles and design tokens live in `src/index.css` (fonts, colors, CSS variables, animations).
- Tailwind configuration in `tailwind.config.ts` sets content paths, dark mode, and extended theme tokens.
- UI primitives (buttons, dialogs, etc.) come from `src/components/ui` and follow shadcn/ui conventions.

## Build & Deploy
- Build the app:
  ```sh
  npm run build
  ```
- Serve `dist/` on any static host (Netlify, Vercel, Cloudflare Pages, etc.).
- Ensure your Supabase function is available in your target environment and `.env` variables are set accordingly.

## Notes
- Do not commit private credentials. The Supabase publishable (anon) key is intended for client-side usage but should still be managed via environment variables.
- Update event content in your Supabase function (`supabase/functions/get-event/index.ts`) or swap in a real data source.

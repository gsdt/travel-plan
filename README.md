# WanderLog — Travel Itinerary Tracker

A single-page React app (Vite + React Router) for tracking trips: flights, accommodations, day-by-day schedules, notes, and maps. Data is stored in the browser (localStorage), seeded from sample data.

## Tech stack

- **Vite** + **React 19** (SPA, no SSR)
- **React Router** for client-side routing
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Leaflet** / **react-leaflet** and **@react-google-maps/api** for maps
- Deploys as static files to **Firebase Hosting**

## Getting Started

```bash
npm install
npm run dev      # dev server at http://localhost:3001
```

## Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the Vite dev server (port 3001)   |
| `npm run build`   | Production build into `dist/`           |
| `npm run preview` | Preview the production build locally    |
| `npm run deploy`  | Build, then deploy to Firebase Hosting  |

## Environment

Set the Google Maps key in `.env.local` (Vite exposes `VITE_`-prefixed vars to the client):

```
VITE_GOOGLE_MAPS_KEY=your-key-here
```

## Routes

- `/` — dashboard (today's timeline)
- `/trips` — all trips
- `/trips/:id` — trip detail (overview / flights / stays / schedule / map / notes)
- `/trips/:id/map` — full-screen map

## Deploy

The build output (`dist/`) is served as static files. `firebase.json` configures the
`travel-in-june-sgth` Hosting site with an SPA rewrite (`** → /index.html`).

```bash
npm run build
firebase deploy --only hosting:travel-in-june-sgth
```

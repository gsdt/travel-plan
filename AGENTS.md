# Project conventions

This is a **Vite + React 19** single-page app (no Next.js, no SSR). Routing is
client-side via **React Router** (`src/App.tsx`); pages live in `src/pages/`,
reusable UI in `src/components/`. Styling is **Tailwind CSS v4** via the
`@tailwindcss/vite` plugin (global styles in `src/globals.css`).

- Client env vars must be prefixed `VITE_` and read via `import.meta.env`.
- The `@/` import alias maps to `src/` (see `vite.config.ts` / `tsconfig.json`).
- Builds output static files to `dist/`, deployed to Firebase Hosting.

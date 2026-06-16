---
name: deploy
description: Build and deploy the travel-plan app to Firebase Hosting. Use when the user asks to deploy, ship, publish, or release the site, or push a new version live.
---

# Deploy travel-plan to Firebase Hosting

This is a Vite + React 19 SPA. Deploying means building static files to `dist/`
and pushing them to Firebase Hosting (site `travel-in-june-sgth`, Firebase
project `mangchung`).

## One-shot deploy

The `deploy` npm script does both build and deploy:

```bash
npm run deploy
```

This runs `vite build && firebase deploy --only hosting:travel-in-june-sgth`.

## Step-by-step (use when debugging a failure)

1. **Typecheck first** — catch type errors before a slow build:
   ```bash
   npx tsc --noEmit
   ```
2. **Build** the static bundle into `dist/`:
   ```bash
   npm run build
   ```
3. **Deploy** only the hosting target:
   ```bash
   firebase deploy --only hosting:travel-in-june-sgth
   ```

## Before you deploy

- **Auth**: Firebase CLI must be logged in. If deploy fails with an auth error,
  the user must run `firebase login` themselves (interactive). Suggest they
  type `! firebase login` in the prompt. Do not attempt to log in for them.
- **Clean tree check**: confirm the working tree is in the state the user wants
  to ship. Deploys are outward-facing — confirm with the user before deploying
  if they haven't explicitly asked to push live right now.
- **Env vars**: client config must be prefixed `VITE_` and is baked into the
  build at `npm run build` time, read via `import.meta.env`.

## After deploying

- The live URL is **https://travel-in-june-sgth.web.app**.
- Report the Hosting URL and the release result from the CLI output. If
  `firebase deploy` prints a deploy/version URL, surface it.

## Verifying

To preview the production build locally before (or instead of) deploying:

```bash
npm run preview
```

## Troubleshooting

- **`firebase: command not found`** → install with `npm i -g firebase-tools`.
- **Wrong project / site** → defaults live in `.firebaserc` (`mangchung`) and
  `firebase.json` (site `travel-in-june-sgth`, `public: dist`). Don't change
  these without asking.
- **404 on page refresh** → expected only if the SPA rewrite is removed;
  `firebase.json` already rewrites `**` → `/index.html`.
- **Build fails on types** → run `npx tsc --noEmit` to see the real errors.

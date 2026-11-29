# Balakumaran S S Portfolio

An interactive graphite sketchbook portfolio built with Next.js, TypeScript, Tailwind CSS, custom CSS illustration styling and Lucide React.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Architecture

- `app/page.tsx`: complete hallway, seven floors, doors, balcony, paper interactions and modal.
- `app/globals.css`: sketchbook materials, floorboards, wood, parchment, responsive layouts and motion.
- `lib/github.ts`: public GitHub repository fetching with session caching and error handling.
- `src/data/`: website-ready JSON content.
- `public/assets/`: approved, privacy-reviewed assets.

Projects are fetched dynamically from `Balakumaran28` at runtime. No local project records are invented.

## Checks

```powershell
npm run test
npm run lint
npm run build
```

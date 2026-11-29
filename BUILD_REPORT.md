# Portfolio Build Report

## Delivered

- Migrated the Phase 1 Vite shell to Next.js 15.5.7 App Router.
- Added Tailwind CSS/PostCSS integration while keeping the sketchbook styling in custom CSS.
- Implemented all seven hallway floors: About Me, Education/Certifications, Projects/Internships, Competitions, Awards, Skills, IEEE and Contact.
- Implemented functional HUD menu, sound state, achievements jump, back controls, door views, modal Escape handling and body-scroll locking.
- Implemented balcony clothesline papers with grayscale-to-color selection, mobile two-tap behavior and detail modal.
- Added GitHub REST API loading, session caching, loading state, empty state, error state and retry behavior.
- Used only real website-ready JSON content and approved local assets.
- Kept team identifiers and excluded privacy-sensitive screenshots out of the public package.

## Design decisions

The attached references were treated as a visual system rather than background art: the hallway is the primary navigation model, floorboards establish scroll chapters, doors are the category affordance, and the balcony is reserved for evidence-rich papers. The palette, type families, graphite borders, wood panels, parchment, clothesline and reserved mascot column match the written specification.

## Validation

- `npm run test`: passed, 1 test file / 1 test.
- `npm run lint`: passed with one non-blocking Fast Refresh advisory for `app/layout.tsx` because Next metadata is exported alongside the root layout component.
- `npm run build`: passed with Next.js 15.5.7, TypeScript checking, static page generation and production optimization.
- `npm run dev`: started successfully at `http://localhost:3000`.

The in-app browser could not reach the sandboxed localhost port, so visual browser screenshots and multi-viewport DOM measurements were not claimed as executed in this environment. The CSS includes the requested 360, 390, 430, 768 and desktop responsive breakpoints, reduced-motion support, no page-level horizontal overflow, and 44px HUD/back controls.

## Run next

```powershell
cd D:\Portfolio\Balakumaran\portfolio-site
npm run dev
```

Then open `http://localhost:3000` and approve the visual direction before further polish or deployment work.

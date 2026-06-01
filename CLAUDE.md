# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000 (hot reload)
npm run build    # Production build; also runs type-checking + linting (fails on errors)
npm run start    # Serve the production build (run after `npm run build`)
npm run lint     # ESLint (next lint)
```

There is no test suite. Treat a clean `npm run build` as the verification gate — it type-checks (`tsc`, strict mode), lints, and statically prerenders all routes. Watch for unused-variable lint errors when deleting JSX (remove now-orphaned helper components too).

## Stack

- **Next.js 15.5.4** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS 3.4** with a custom theme (no UI component library)
- `next/font/google` for self-hosted fonts (no external font requests)
- `lucide-react` for icons
- Pages are static / prerendered. The dynamic riddim route uses `generateStaticParams`. Only the onboarding screen and small interactive bits are Client Components; everything else is a Server Component. No backend — data is typed mock consts.

## Architecture

This app has **two visual identities** that coexist:

1. **Light landing page** (`/`, `app/page.tsx`) — the original marketing card. Light theme, Archivo + JetBrains Mono. **Leave this as-is** unless asked; its only entry into the app is its two CTAs, which link to `/onboarding`.
2. **Dark app** (`/onboarding`, `/riddim/[slug]`) — the real product. Dark theme (`#0a0a0a`), Oswald / Inter / Space Mono.

### User flow
The full flow goes:

1. **Country Selection** — user picks their region (Jamaica, UK, USA, Ghana, etc.), each with a cultural subtitle. Hits "Next →"
2. **Genre Preferences** — multi-select pill tags (Dancehall, Lovers Rock, Hardcore, Roots, Basement, Digital). Can skip. Hits "Enter the Database →"
3. **Feed** — scrollable riddim cards with search + filter tabs (All / Trending / New). User taps Chromatic Riddim.
4. **Riddim Detail** — full leaderboard with ranked cuts, vote counts, momentum indicators (Peaking / Rising / Stable / Slipping), Play All and Share actions. Back to Feed → taps Producers tab
5. **Producers Directory** — verified (LIVE badge) vs unverified producers, with a tooltip on hover confirming verification status.

### Routes

- `/` — landing card; CTAs → `/onboarding`.
- `/onboarding` — Client Component. Country selection (`useState`, Jamaica default). "Next →" → `/riddim/iron-storm-riddim`.
- `/riddim/[slug]` — Server Component. Riddim detail with a typed mock `RIDDIM` const (5 cuts) defined inline; `generateStaticParams` prerenders `iron-storm-riddim`. Desktop uses a `lg:grid-cols-[1fr_400px]` layout with a sticky scrollable track list.

### Key files

- `app/layout.tsx` — loads **5** Google fonts as CSS variables: landing keeps `--font-display` (Archivo) + `--font-mono` (JetBrains, the `<body>` default); the dark app adds `--font-oswald` (display), `--font-inter` (mapped to Tailwind `font-sans`), `--font-space` (`font-spaceMono`). Carries `suppressHydrationWarning` on `<html>`/`<body>` for browser-extension false positives.
- `app/globals.css` — Tailwind directives, design-system CSS variables in `:root`, and bespoke utilities: `.logo-glow` (dark app), `.hero-glow` / `.green-dot-glow` (landing). Global background is dark `#0a0a0a`; the landing's `<main>` paints its own light bg over it.
- `components/` — shared dark-app components: `DotIndicator` (4-dot step, `activeStep` prop), `TagBadge`, `StatCard`, `CountryItem`, `TrackCard`, `BottomNav` (lucide icons). Keep these presentational and typed (no `any`).

### Design system conventions

- **Colors** live in `tailwind.config.ts` under the `riddim` namespace. Landing tokens: `green` (#22c55e), `ink`, `paper`, `card`. Dark-app tokens: `bg` (#0a0a0a), `surface` (#141414), `surfaceHover` (#1e1e1e), `border` (#2a2a2a), `spotify` (#1db954). The 4 dot colors and most muted text map to Tailwind defaults (green-500, yellow-700, orange-700, red-700, gray-400) — no extra tokens.
- **Fonts by surface**: landing → `font-display` (Archivo) + `font-mono` (JetBrains). Dark app → `font-oswald` for logos/titles, `font-sans` (Inter) for body, `font-spaceMono` for UI labels (uppercase, tracking-widest, text-xs). New dark-app pages must set `font-sans` on their root (the `<body>` default is `font-mono`).
- **Layout**: mobile-first, `max-w-md` columns widening at `sm`/`md`/`lg`. The riddim page has a fixed `BottomNav` — give scroll content bottom padding (`pb-28`) so it isn't covered.
- No placeholder images: album art is a colored `div` with the artist's initial.

## Path alias

`@/*` maps to the repo root (e.g. `import x from "@/app/..."`). `components/` is already globbed by Tailwind's `content` config but does not exist yet — create it there for shared components.

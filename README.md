# Piyush Tripathi | Developer Portfolio

Live deployment: https://piyush-portfolio-five-green.vercel.app/

Personal software engineering portfolio of **Piyush Tripathi**, B.Tech CSE (Data Science) student at Rathinam Institute of Technology, Bangalore, full-stack & backend developer, and open-source maintainer across Meshery (CNCF), Layer5, and Blowhorn AI.

## Stack

- **Frontend:** React 19, TypeScript (`strict`), Vite 6, Tailwind CSS 4, Motion, Lucide React
- **Typography & Assets:** Self-hosted `@fontsource/cinzel`, `@fontsource/cormorant-garamond`, `@fontsource/inter`, plus local AVIF/WebP imagery
- **Telemetry & Hosting:** Vercel (`@vercel/analytics`, `@vercel/speed-insights`) with security/cache headers in `vercel.json`

## Key Features

- Responsive obsidian-and-ember UI (`320px` upward) with WCAG 2.2 AA contrast targets, visible focus outlines, keyboard modal/menu handling, and `prefers-reduced-motion` support
- Data-driven content architecture in `src/data/` (`site.ts`, `projects.ts`, `covenants.ts`, `academics.ts`, `attributes.ts`, `github.json`)
- Verified academic ledger (`VTU Year 1: 8.61/10`, `MirAI Year 1: 9.01/10`), client project cards (`Darpex`, `Vinayak Pandey: Visual Studio`, `SSGU Machinery`), interactive attribute matrix, and downloadable resume PDF (`public/resume.pdf`)
- Automated GitHub Actions CI (`typecheck`, `lint`, `build`) and weekly GitHub contribution snapshot workflow (`scripts/fetch-github.mjs`)

## Scripts

```bash
npm ci              # Install dependencies
npm run dev         # Start local Vite dev server
npm run typecheck   # Run TypeScript check
npm run lint        # Run ESLint across repository
npm run build       # Typecheck and build production bundle to dist/
npm run preview     # Preview production bundle locally
npm run fetch:github # Refresh src/data/github.json (optional GITHUB_TOKEN env var)
```

## Environment Variables

- `GITHUB_TOKEN` (optional, Node script only): Used solely by `npm run fetch:github` when querying GitHub search APIs cleanly with higher rate limits. Never exposed to the browser bundle.

# Project Guidelines — The Forgotten Kingdom

## Content Integrity Rules
1. Use only facts verified from the project specification, owner inputs, or public sources directly inspected (such as the owner's GitHub repositories).
2. Never invent proficiency levels, percentages, ratings, star scores, dates, employers, awards, user counts, testimonials, or unverified links.
3. Keep all portfolio copy and structured data in typed modules under `src/data/` so updates never require editing React components.
4. Never ship dead controls, `href="#"` placeholders, or lorem ipsum text. If a repository URL, live demo URL, resume file, or canonical site URL is missing, omit its control/tag cleanly.
5. Reproduce exact quoted specification copy faithfully; keep additional supporting copy concise, plain, and factual.
6. Never include third-party trademarked game screenshots, logos, fonts, audio, characters, or signature symbols in code, SVG, or generated art.

## Engineering Standards
1. Keep reusable UI primitives (`Section`, `SectionHeading`, `OrnateFrame`, `RuneButton`, `RelicCard`, `EmberCanvas`, `FogLayer`), sections, hooks, and data cleanly separated.
2. Mobile-first responsive design with zero horizontal overflow from `320px` upward and interactive touch targets of at least `44px`.
3. Enforce WCAG 2.2 AA contrast (use `muted-hi` `#948E81` on `surface` `#191715`, never `muted` `#827D72`; reserve `border` `#39332A` for decorative lines only), visible `#B69A63` focus rings, keyboard navigation, mobile menu focus trap, skip-to-content link, descriptive alt text, and `aria-hidden="true"` on decorative atmospheric layers.
4. Respect `prefers-reduced-motion` everywhere (disable particles, parallax, flicker, smooth scrolling; shorten loader to a gentle fade; render content immediately) and pause offscreen or background-tab canvas animations.
5. Self-host fonts (`Cinzel`, `Cormorant Garamond`, `Inter`) with only used weights; optimize imagery to local AVIF/WebP with explicit `width`/`height`; preload the primary hero image only and lazy-load all below-the-fold media.
6. Keep `GITHUB_TOKEN` (if used by `npm run fetch:github`) strictly in Node script environment variables — never expose any token in client code or bundles.

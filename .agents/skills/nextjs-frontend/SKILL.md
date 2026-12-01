---
name: nextjs-frontend
description: Use for work in apps/web — Next.js 16 App Router, Tailwind CSS v4, Three.js, responsive layout, accessibility, and performance. Covers the project's component and styling conventions.
---

# Next.js Frontend (`apps/web`)

## Status: default starter scaffolded

`apps/web` is scaffolded with the default `create-next-app` page. The portfolio UI has not
been built. Do not redesign the starter or add sections until the user explicitly asks.

## Before writing code

1. Read `AGENTS.md` and `apps/web/AGENTS.md`.
2. Read the relevant Next.js guide under `apps/web/node_modules/next/dist/docs/`.
   Next.js 16 differs from older versions.
3. Inspect the component you are changing and the shared tokens in
   `apps/web/styles/globals.css`.
4. Load the `bilingual-comments` skill.

## Stack

- Next.js 16 App Router, **JavaScript** (not TypeScript).
- React 19, Tailwind CSS v4, Three.js.
- Path alias: `@/*` → `apps/web/*`.
- Only the starter SVGs exist; no portfolio assets or visual direction yet.

## Conventions

- Default to **Server Components**. Add `"use client"` only for state, effects, browser
  APIs, or Three.js.
- Keep content/config editable in `apps/web/data/` or `apps/web/content/`; do not scatter
  personal data across components.
- Use design tokens (`bg-background`, `text-foreground`) instead of hardcoded colors.
  Change the palette in `styles/globals.css`.
- Prefer small components with a single responsibility. Co-locate related UI in
  `components/`.
- Use `next/font` for fonts. Do not add `<link>` font tags.
- Use semantic HTML and accessible names. Decorative visuals are `aria-hidden="true"`.
- Respect `prefers-reduced-motion`; never make content depend on animation to be visible.
- Keep mobile-first. Test at ~375 px, 768 px, and 1440 px.
- Avoid horizontal overflow from decorative elements; use `overflow-x: clip` where needed.

## Three.js rules

- Import `three` dynamically inside `useEffect`; never at module scope.
- Cap device pixel ratio at 2.
- Pause rendering when the canvas is off-screen or the tab is hidden.
- Render a single static frame for reduced motion.
- Dispose geometries, materials, textures, renderer, and the canvas on unmount.
- Handle resize with `ResizeObserver`; handle WebGL creation failure gracefully.
- Keep the scene decorative; provide a CSS fallback (glow/gradient).

## Accessibility

- Keyboard reachable controls with visible focus.
- `aria-expanded` / `aria-controls` for the mobile menu; close on `Escape`.
- One `h1` per page; section headings in order.
- Sufficient contrast; the accent is for emphasis, not body text.
- Provide a skip link and a `<noscript>` fallback for reveal animations.

## Performance

- Do not block first paint with 3D or heavy libraries.
- Prefer server rendering for content.
- Keep client components small and leaf-level.
- Avoid layout shift: reserve space for the canvas and media.
- Measure with Lighthouse or the browser trace before optimizing.

## Verification

```bash
pnpm lint
pnpm build
pnpm dev
```

For UI changes, open the page and check:

- Desktop and mobile layouts.
- Console errors and failed requests.
- Keyboard navigation and focus states.
- Reduced motion.
- Horizontal overflow.
- The 3D canvas appears and pauses off-screen.

## Common pitfalls

- The app is scaffolded with the default starter; do not assume custom routes or components
  exist.
- There is no API route right now; the earlier bridge was removed.
- Do not import server-only modules into client components.
- Do not use `<img>` for content images; use `next/image` when images are added.
- Tailwind v4 uses CSS-first configuration; tokens live in `@theme inline`.

# AGENTS.md — apps/web

Scope: the Next.js frontend. Read the root `AGENTS.md` first.

## Status: default starter scaffolded

The Next.js 16 app is scaffolded in JavaScript with React 19, Tailwind CSS v4, and ESLint.
`app/page.js` is the untouched create-next-app starter page; the portfolio UI has not been
built. Do not redesign or add sections until the user explicitly asks.

Global CSS lives in `styles/globals.css` and is imported by `app/layout.js`. Do not add
`app/globals.css`.

## Conventions

- JavaScript, not TypeScript.
- App Router; Server Components by default, `"use client"` only when required.
- Tailwind CSS v4 tokens; no hardcoded palette values.
- Every code line has a bilingual `VI: ... | EN: ...` comment.
- Read the relevant guide in `node_modules/next/dist/docs/` before using Next APIs.
- `package.json` and `jsconfig.json` are strict JSON: no comments. They are documented in
  `apps/web/README.md`.

## Structure

Full details: `apps/web/docs/folder-structure.md`.

```text
app/            # routes, layouts, metadata, BFF route handlers
actions/        # server actions
animations/     # motion variants
assets/         # imported assets
components/     # ui, layout, sections, three, forms
config/         # site config, env schema
constants/      # shared constants
content/        # MDX/copy content
data/           # structured static data
docs/           # package docs, ADRs
features/       # optional domain modules
hooks/          # custom React hooks
lib/            # api, seo, three integrations
providers/      # React context providers
public/         # URL-served files
schemas/        # validation schemas
scripts/        # dev/build/ops scripts
services/       # domain API calls
store/          # client state
styles/         # global CSS (globals.css), tokens
tests/          # unit, integration, e2e, fixtures, mocks
types/          # shared types
utils/          # pure helpers
```

## UI rules (once built)

- Mobile-first; verify at ~375 px, 768 px, and 1440 px.
- Semantic landmarks, one `h1`, visible focus, keyboard access.
- Respect `prefers-reduced-motion`; content must remain visible without JS animations.
- Keep the palette in CSS variables; the Three.js scene reads `--accent`.
- Use `next/font`; do not add font `<link>` tags.
- Use `next/image` for content images when they are added.

## Three.js rules (once built)

- Dynamic import inside `useEffect`; never at module scope.
- Cap DPR at 2, pause off-screen/hidden, render one frame for reduced motion.
- Dispose every geometry, material, texture, renderer, and canvas.
- Provide a CSS fallback if WebGL fails.

## Data and API

- Do not put business logic in components.
- When the standalone API exists, use an environment-based base URL and shared contracts.

## Do not

- Redesign the starter page or add sections without an explicit request.
- Edit `.next/`, lockfiles, or generated agent blocks.
- Import server-only modules into client components.
- Add dependencies without justification.
- Remove accessibility or reduced-motion behavior.

## Next.js 16 note

Next.js 16 differs from older versions. Once installed, read the relevant guide under
`node_modules/next/dist/docs/` and heed deprecation notices. `next dev` may add a generated
agent block to this file; keep it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

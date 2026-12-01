# Folder Structure — apps/web

**Status:** folders + the default `create-next-app` starter on top of a full-page CRT
blue-screen backdrop. The portfolio UI has not been built.

The backdrop is `@designcodeio/threeui`'s `CrtBackground` (variant `blue-screen`, MIT),
mounted through `components/three/crt-scene.jsx`. The app is forced into dark mode so the
starter content stays readable over the dark CRT.

This is the Next.js App Router layout. It separates routing, UI, data access, state,
styling, and tests so the app can grow without turning into a dump.

```text
apps/web/
├── app/
│   ├── layout.js            # root layout, imports styles/globals.css
│   ├── page.js              # default create-next-app starter page
│   ├── favicon.ico
│   ├── (site)/              # public routes: home, work, about, contact
│   ├── (legal)/             # privacy, terms, cookies
│   └── api/                 # route handlers / BFF proxy only
├── actions/                 # server actions (form mutations, revalidation)
├── animations/              # motion variants and animation helpers
├── assets/                  # imported/bundled assets
│   ├── fonts/
│   ├── icons/
│   └── images/
├── components/
│   ├── forms/               # form controls and composed forms
│   ├── layout/              # header, footer, shell, navigation
│   ├── sections/            # page sections (hero, work, contact)
│   ├── three/               # Three.js scenes and wrappers
│   └── ui/                  # primitives: button, input, badge, dialog
├── config/                  # site config, navigation, env schema
├── constants/               # shared constants
├── content/                 # MDX/copy content
│   ├── pages/
│   └── projects/
├── data/                    # structured static data (projects, socials)
├── docs/                    # package docs and ADRs
│   └── decisions/
├── features/                # optional domain modules
├── hooks/                   # custom React hooks
├── lib/                     # integrations and low-level clients
│   ├── api/                 # HTTP client, endpoints, error mapping
│   ├── seo/                 # metadata and JSON-LD helpers
│   └── three/               # Three.js setup, loaders, disposables
├── providers/               # React context providers
├── public/                  # files served as-is by URL
│   ├── files/               # CV, PDFs, downloads
│   ├── icons/
│   ├── images/
│   └── og/                  # Open Graph images
├── schemas/                 # validation schemas (zod)
├── scripts/                 # dev/build/ops scripts
├── services/                # domain API calls used by UI/server code
├── store/                   # client state stores
├── styles/                  # global CSS (globals.css), tokens, layers
├── tests/
│   ├── e2e/
│   ├── fixtures/
│   ├── integration/
│   ├── mocks/
│   └── unit/
├── types/                   # shared JSDoc/TS types
└── utils/                   # pure helpers with no side effects
```

## What goes where

| Folder | Put here | Do not put here |
| --- | --- | --- |
| `app/` | routes, layouts, metadata, loading/error files | reusable UI, business logic |
| `app/(site)/` | public-facing pages | admin or API code |
| `app/(legal)/` | privacy, terms, cookies | product features |
| `app/api/` | route handlers, BFF proxy, webhooks | domain logic (use `apps/api`) |
| `actions/` | server actions for forms/mutations | client-only event handlers |
| `animations/` | reusable variants, transitions, easings | one-off inline styles |
| `assets/` | assets imported by the bundler | files referenced by URL |
| `components/ui/` | unstyled/small primitives | page sections |
| `components/layout/` | header, footer, shell, nav | business features |
| `components/sections/` | composed page sections | generic primitives |
| `components/three/` | canvas wrappers, scenes, shaders | 2D UI |
| `components/forms/` | form fields and composed forms | API clients |
| `config/` | site metadata, nav config, env schema | secrets |
| `constants/` | stable values used in multiple files | environment-specific values |
| `content/` | MDX, long-form copy, case studies | runtime API data |
| `data/` | structured static data | secrets or user data |
| `features/` | optional domain modules (UI + hooks + services) | shared primitives |
| `hooks/` | reusable React hooks | components |
| `lib/api/` | fetch wrapper, endpoints, error mapping | React components |
| `lib/seo/` | metadata, JSON-LD, sitemap helpers | page copy |
| `lib/three/` | renderer setup, loaders, cleanup helpers | scene markup |
| `providers/` | context providers and app wrappers | global CSS |
| `public/` | files served by URL | imported modules |
| `schemas/` | zod/validation schemas | database models |
| `scripts/` | Node scripts for dev/build/ops | runtime app code |
| `services/` | domain API calls (`getProjects`, `sendContact`) | UI state |
| `store/` | client stores (Zustand/Context) | server data fetching |
| `styles/` | globals, tokens, CSS layers | component-specific styles |
| `tests/` | unit, integration, e2e, fixtures, mocks | production code |
| `types/` | shared types and JSDoc typedefs | runtime code |
| `utils/` | pure helpers (format, slug, clamp) | side effects |

## Rules

1. **No business logic in `app/api/`.** That belongs in `apps/api`.
2. **No React in `lib/` or `utils/`.** Keep them framework-free.
3. **One source of truth.** `data/` for structured content, `content/` for long-form copy.
4. **`features/` is optional.** Use it only when a domain grows enough to own UI, hooks,
   and services together. Otherwise keep code in `components/` + `hooks/` + `services/`.
5. **Assets:** imported assets go in `assets/`; URL-served files go in `public/`.
6. **Tests:** unit tests near `tests/unit/`, integration in `tests/integration/`, browser
   flows in `tests/e2e/`.
7. **No empty abstraction.** Create a file only when it has a purpose.
8. **Bilingual comments** on every line once code is added.

## Scaffolded files

- `app/layout.js`, `app/page.js`, `app/favicon.ico`
- `components/three/crt-scene.jsx` (full-page CRT blue-screen backdrop)
- `hooks/use-reduced-motion.js`, `hooks/use-webgl-support.js`
- `styles/globals.css` (global CSS lives here, not in `app/`)
- `styles/crt-scene.css` (fixed `.shader-frame` host for the CRT)
- `next.config.mjs`, `jsconfig.json`, `eslint.config.mjs`, `package.json`
- `public/next.svg`, `public/vercel.svg`, `public/file.svg`, `public/globe.svg`,
  `public/window.svg`

## Not created yet

- `middleware.js` (only if needed)
- Portfolio pages, components, and sections
- API route handlers (the API will live in `apps/api`)

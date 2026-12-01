# Architecture

## Goals

- A fast, accessible, responsive portfolio.
- Clear separation between UI, API, and heavy compute.
- Room to grow without a rewrite.
- Simple local development with pnpm workspaces.

## Current state (scaffold)

`apps/web` has the default Next.js 16 starter:

- `app/layout.js` — root layout, imports `styles/globals.css`.
- `app/page.js` — default `create-next-app` page.
- `styles/globals.css` — Tailwind v4 import and default theme tokens.

`apps/api`, `services/engine`, and `packages/shared` are still placeholders. The portfolio
UI has not been built.

## Target state

```text
Browser
   │
   ▼
apps/web (Next.js UI)
   │  HTTPS / JSON
   ▼
apps/api (Hono)
   │  HTTP / JSON (only for heavy work)
   ▼
services/engine (Rust)
   │
   ▼
PostgreSQL / Redis / object storage (when needed)
```

### Responsibilities

| Layer | Owns | Does not own |
| --- | --- | --- |
| `apps/web` | UI, routing, rendering, client state, Three.js | business rules, secrets, heavy compute |
| `apps/api` | HTTP contracts, validation, auth, orchestration | UI, rendering, CPU-heavy work |
| `services/engine` | CPU-bound processing, simulation, media | auth, UI, simple CRUD |
| `packages/shared` | framework-free contracts and constants | runtime side effects, framework imports |

## Boundaries

- `apps/web` must not import `apps/api` or `services/engine` source.
- Shared request/response types go in `packages/shared`.
- Rust is reached over HTTP/JSON, not FFI, unless profiling justifies otherwise.
- Each deployable owns its environment variables.

## Request flows

### Read path (current scaffold)

1. Browser requests a page.
2. Next.js renders `apps/web/app/page.js` on the server.
3. Tailwind styles come from `apps/web/styles/globals.css`.
4. There is no Three.js scene yet; the page is the default starter.

### Read path (target)

1. Browser requests a page.
2. Next.js renders the shell.
3. The API returns typed data from `apps/api`.
4. Shared contracts validate the shape at the boundary.

### Heavy work (target)

1. `apps/api` validates the request and enforces auth/rate limits.
2. It calls `services/engine` with a bounded timeout and request ID.
3. Rust performs the CPU-bound work and returns a structured result.
4. Hono maps the result to the public contract.

## Data ownership

- `apps/web`: presentation-only data and site copy.
- `apps/api`: user-facing domain data, auth, validation.
- `services/engine`: stateless compute unless a dedicated store is justified.
- `packages/shared`: no data storage.

## Deployment

- First deployable milestone: one Next.js app (`apps/web`).
- Later: `apps/web` + `apps/api` as separate services.
- Add `services/engine` only when a measured need exists.
- Keep the Rust service optional; the site must work without it.

## Non-goals

- Microservices for their own sake.
- A Rust rewrite of CRUD.
- A CMS before content needs it.
- Premature abstraction in `packages/shared`.

## Decisions

- **JavaScript, not TypeScript, in `apps/web`** — matches the user's choice; keep JSDoc
  where types matter.
- **Hono for the API** — small, portable, works in Node and edge runtimes.
- **Rust for heavy tasks only** — performance and predictability where it matters.
- **HTTP between Hono and Rust** — independent deploys, simpler failure isolation.

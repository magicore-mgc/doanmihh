# Roadmap

Status: **Phase 1 started — default Next.js starter only**. Wait for the user's command
before building the portfolio UI or later phases.

## Phase 0 — Skeleton (done)

- [x] Monorepo folders (`apps`, `services`, `packages`, `docs`, `infra`).
- [x] Placeholder structure for web, Hono API, Rust engine, shared package.
- [x] AI rules: `AGENTS.md`, `CLAUDE.md`, Cloudflare-style skills, Anthropic subagents.
- [x] Bilingual comment convention documented.
- [x] Earlier generated UI removed at the user's request.

## Phase 1 — Frontend scaffold (started)

The default starter is in place. The portfolio UI still needs explicit direction.

- [x] Create `apps/web/package.json` (`@portfolio/web`).
- [x] Scaffold Next.js App Router + Tailwind CSS with `create-next-app`.
- [x] Add root `dev`, `build`, `start`, `lint` scripts.
- [x] Move global CSS to `apps/web/styles/globals.css`.
- [x] Add the default `app/layout.js` and `app/page.js`.
- [ ] Agree on sections, colors, and content with the user.
- [ ] Replace the starter layout, fonts, tokens, and metadata.
- [ ] Build the responsive UI.
- [ ] Add the Three.js scene only if it serves the design.

## Phase 2 — Content and polish

- [ ] Replace placeholder name, email, socials, location.
- [ ] Add real projects and case studies.
- [ ] Add a résumé/CV link.
- [ ] Add analytics (privacy-friendly).
- [ ] Final SEO/OG pass and custom domain.
- [ ] Accessibility audit (keyboard, screen reader, contrast).

## Phase 3 — Standalone Hono API

- [ ] Create `apps/api` package (`@portfolio/api`).
- [ ] Add routes, validation, error envelope, CORS, request IDs.
- [ ] Add tests.
- [ ] Point `apps/web` at the API base URL.
- [ ] Document the contract.

## Phase 4 — Rust engine

Only start after measuring a bottleneck.

- [ ] Create the Cargo crate in `services/engine`.
- [ ] Add `/health`, `/ready`, and the first compute endpoint.
- [ ] Add timeouts, bounded queues, tracing.
- [ ] Add benchmarks and integration tests.
- [ ] Wire Hono → Rust with a feature flag and graceful fallback.

## Phase 5 — Contact and data

- [ ] Real contact form with validation.
- [ ] Email provider integration.
- [ ] Spam protection / rate limiting.
- [ ] Database only if content needs it.
- [ ] Admin/auth only if there is a real workflow.

## Phase 6 — Growth

- [ ] Writing/notes section.
- [ ] Uses page.
- [ ] RSS/sitemap.
- [ ] i18n (Vietnamese/English) if needed.
- [ ] Case-study detail pages.

## Phase 7 — Operations

- [ ] CI: lint, build, tests, Rust checks.
- [ ] Docker images and compose.
- [ ] Preview deployments.
- [ ] Monitoring, error tracking, uptime checks.
- [ ] Backups and runbooks.

## Rules for every phase

- Keep the site working at every step.
- No premature services or abstractions.
- Bilingual comments on all new code.
- Measure before optimizing; benchmark Rust work.
- Do not start a phase without an explicit request.

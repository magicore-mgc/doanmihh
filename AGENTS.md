# AGENTS.md — Portfolio Monorepo

> Primary instruction file for AI coding agents (Codex, Claude Code, Cursor, Gemini CLI, etc.).
> Read this file first, then the nearest nested `AGENTS.md`, then the relevant skill in
> `.agents/skills/`.

## 0. Language policy

- **Code comments:** every line of code must carry a bilingual comment in the form
  `VI: ... | EN: ...`. This is non-negotiable. See
  `.agents/skills/bilingual-comments/SKILL.md`.
- **Commit messages:** English, Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- **Site copy:** English unless the user asks otherwise.
- **Agent explanations to the user:** Vietnamese unless the user asks otherwise.
- **Docs and rules:** English, with Vietnamese where it helps the team.

## 1. Mission

Build a fast, accessible, fully responsive portfolio that can grow into a full-stack
product:

- `apps/web` — Next.js App Router UI, Tailwind CSS, Three.js (default starter scaffolded;
  portfolio UI not built).
- `apps/api` — standalone Hono backend (placeholder).
- `services/engine` — Rust service for measured heavy tasks (placeholder).
- `packages/shared` — shared contracts, constants, and types.
- `docs`, `infra` — architecture notes and deployment assets.

`apps/web` is scaffolded with the default `create-next-app` page. `apps/api`,
`services/engine`, and `packages/shared` are placeholders. Check the actual files before
planning; do not assume the portfolio UI exists.

## 2. Non-negotiable rules

1. **Bilingual comments on every line.**
   - JS/TS/Rust: `const value = 1; // VI: Khai báo giá trị. | EN: Declare the value.`
   - JSX: `{/* VI: ... | EN: ... */}` directly above the line.
   - CSS: `/* VI: ... | EN: ... */`
   - YAML/TOML: `# VI: ... | EN: ...`
   - SQL: `-- VI: ... | EN: ...`
   - Strict JSON cannot hold comments: use `.jsonc` when supported, otherwise document the
     file in the nearest `README.md`. Never add invalid comments to JSON.
2. **Respect boundaries.** `apps/web` must not import from `apps/api/src` or
   `services/engine/src`. Shared contracts belong in `packages/shared`.
3. **No secrets in the repo.** Use `.env.local` / `.env` and keep `.env.example` current.
4. **Do not add dependencies without justification.** Prefer platform APIs and existing
   packages. Explain the trade-off in the PR/commit.
5. **Next.js 16 is not the Next.js in your training data.** The app is scaffolded; read
   the relevant guide under `apps/web/node_modules/next/dist/docs/` and the nested
   `apps/web/AGENTS.md` before writing Next code.
6. **Accessibility is part of done.** Keyboard reachable, visible focus, semantic
   landmarks, `prefers-reduced-motion`, alt text, and AA contrast.
7. **Performance is a feature.** No blocking 3D, no layout shift, no unoptimized images.
   Lazy-load heavy code, pause off-screen work, and measure before optimizing.
8. **Rust only for measured heavy work.** CPU-bound parsing, media processing, simulation,
   compression, or hot paths. Do not rewrite simple CRUD in Rust.
9. **Tests accompany behavior.** Add or update tests for API, Rust, and critical UI logic.
10. **Small, reviewable diffs.** Do not rewrite unrelated files or reformat whole folders.
11. **Ask before destructive actions.** Deleting data, dropping tables, force-pushing, or
    removing user work requires explicit confirmation.
12. **Keep the structure lean.** Do not create empty architecture for its own sake; extend
    the existing structure deliberately.
13. **Do not build ahead of the user.** Do not redesign the starter page, choose a visual
    direction, or implement API/Rust services until the user explicitly asks. The custom
    portfolio UI was removed at the user's request; do not recreate it on your own.

## 3. Repository map

```text
portfolio-website/
├── apps/
│   ├── web/                  # Next.js frontend (default starter; UI not built)
│   │   ├── app/              # routes, layouts, metadata
│   │   ├── components/       # ui, layout, sections, three, forms
│   │   ├── hooks/            # custom React hooks
│   │   ├── lib/              # api, seo, three integrations
│   │   ├── services/         # domain API calls
│   │   ├── styles/           # global CSS, tokens
│   │   ├── public/           # URL-served files
│   │   ├── tests/            # unit, integration, e2e
│   │   └── docs/             # folder-structure.md, ADRs
│   └── api/                  # standalone Hono backend (placeholder)
│       ├── src/routes/
│       ├── src/middleware/
│       ├── src/lib/
│       ├── src/types/
│       ├── tests/
│       └── docs/
├── services/
│   └── engine/               # Rust service (placeholder, no Cargo.toml)
├── packages/
│   └── shared/               # shared contracts/constants (placeholder)
├── docs/                     # architecture, conventions, roadmap
├── infra/                    # docker, deploy, scripts
├── .agents/skills/           # Cloudflare-style Agent Skills
├── .claude/agents/           # Anthropic-style subagents
├── AGENTS.md                 # this file (Codex/general)
├── CLAUDE.md                 # Claude Code entrypoint
├── pnpm-workspace.yaml
└── package.json
```

## 4. Commands

`apps/web` is scaffolded. Run from the repository root:

```bash
pnpm install
pnpm dev       # Next.js at http://localhost:3000
pnpm lint
pnpm build
pnpm start
```

Filter a package when needed:

```bash
pnpm --filter @portfolio/web <script>
```

`apps/api` and `services/engine` have no packages yet. Do not invent scripts that point to
missing packages.

When you scaffold a new package, add its scripts and document them here.

## 5. Skill routing

Load the smallest relevant skill before starting:

| Task | Skill |
| --- | --- |
| Any code change | `.agents/skills/bilingual-comments/SKILL.md` |
| Next.js UI, Tailwind, Three.js | `.agents/skills/nextjs-frontend/SKILL.md` |
| Hono routes, validation, API errors | `.agents/skills/hono-api/SKILL.md` |
| Rust service, performance work | `.agents/skills/rust-engine/SKILL.md` |
| Workspace commands, adding packages | `.agents/skills/monorepo-workflow/SKILL.md` |

If a task spans multiple areas, load each relevant skill and keep the boundaries explicit.

## 6. Subagents

Anthropic-style subagents live in `.claude/agents/`:

- `frontend-engineer` — Next.js UI, responsive layout, accessibility.
- `backend-engineer` — Hono API, validation, contracts.
- `rust-engineer` — Rust service, benchmarks, safety.
- `code-reviewer` — read-only review; checks rules, tests, and regressions.

Delegate when the work is large enough to run in parallel. Do not delegate trivial edits.

## 7. Workflow

1. **Read** this file, the nearest nested `AGENTS.md`, and the relevant skill.
2. **Inspect** the current files. `apps/web` has the default starter; the API and Rust
   service are empty. Do not assume custom pages exist.
3. **Wait** for an explicit request before changing the UI direction or scaffolding a
   backend package.
4. **Plan** the smallest coherent change. State assumptions.
5. **Implement** with bilingual comments and tests.
6. **Verify** with the commands that exist for that package.
7. **Report** what changed, what was verified, and what remains.

## 8. Definition of done

- [ ] The change was explicitly requested; no unrequested UI/API/Rust work.
- [ ] Behavior matches the request and remains responsive (once UI exists).
- [ ] Every new/changed code line has a `VI: ... | EN: ...` comment.
- [ ] No boundary violations or secrets.
- [ ] Available lint/build/test commands pass.
- [ ] Keyboard, focus, and reduced-motion behavior checked for UI work.
- [ ] Relevant tests added or updated.
- [ ] Docs updated when contracts, commands, or structure change.

## 9. Current status

- `apps/web` is scaffolded with Next.js 16, React 19, Tailwind CSS v4, and JavaScript.
- `app/page.js` is the default `create-next-app` starter; the portfolio UI is not built.
- Global CSS lives in `apps/web/styles/globals.css`.
- `apps/api` and `services/engine` are folder placeholders; `packages/shared` is empty.
- Do not redesign the UI or implement the API/Rust service until the user gives the next
  instruction.

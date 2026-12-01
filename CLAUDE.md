# CLAUDE.md — Claude Code entrypoint

@AGENTS.md

## Claude-specific notes

- Treat `AGENTS.md` as the source of truth. This file only adds Claude Code behavior.
- Read the nearest nested `AGENTS.md` before editing a package:
  - `apps/web/AGENTS.md` for Next.js work.
  - `apps/api/AGENTS.md` for Hono work.
  - `services/engine/AGENTS.md` for Rust work.
- Load the matching skill from `.agents/skills/` before coding. The
  `bilingual-comments` skill is mandatory for every code change.
- `apps/web` is scaffolded with the default `create-next-app` starter; the portfolio UI is
  not built. `apps/api`, `services/engine`, and `packages/shared` are placeholders. Do not
  redesign the UI or implement backend code until the user explicitly asks.
- Global CSS lives in `apps/web/styles/globals.css`, not `app/globals.css`.
- Use the subagents in `.claude/agents/` for large, separable tasks:
  - `frontend-engineer`
  - `backend-engineer`
  - `rust-engineer`
  - `code-reviewer`
- Verify web changes with `pnpm lint`, `pnpm build`, and a browser check at desktop and
  mobile widths. Check console errors and horizontal overflow.
- Never edit generated output (`.next/`, `target/`, lockfiles) by hand.
- Keep `apps/api` and `services/engine` as placeholders until the user explicitly asks
  to implement them.
- When reporting back, answer in Vietnamese and list the files changed.

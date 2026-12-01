---
name: monorepo-workflow
description: Use when adding packages, running workspace commands, managing dependencies, or changing the repository structure. Covers pnpm workspaces, boundaries, env files, and CI expectations.
---

# Monorepo Workflow

## Workspace

- Package manager: **pnpm** (see `packageManager` in the root `package.json`).
- Workspace globs: `apps/*`, `packages/*` (`pnpm-workspace.yaml`).
- One lockfile at the repository root. Never create a lockfile inside a package.
- Run installs from the root.

## Commands

`apps/web` is scaffolded. Run from the repository root:

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm --filter @portfolio/web add <package>
pnpm --filter @portfolio/web remove <package>
pnpm -r <script>          # run a script in every package that has it
```

`apps/api` and `services/engine` have no package yet. Do not invent scripts for missing
packages.

## Adding a package

1. Create the folder under `apps/` or `packages/`.
2. Add a `package.json` with:
   - a scoped name (`@portfolio/<name>`),
   - `"private": true` unless it is published,
   - explicit scripts.
3. Add bilingual comments where the file type allows.
4. Run `pnpm install` from the root.
5. Update `AGENTS.md`, `docs/architecture.md`, and this skill if the boundary changes.

## Dependency boundaries

| Package | May depend on | Must not depend on |
| --- | --- | --- |
| `apps/web` | `packages/shared`, npm libraries | `apps/api`, `services/engine` source |
| `apps/api` | `packages/shared` | `apps/web`, Rust source |
| `services/engine` | Rust crates only | JS/TS packages |
| `packages/shared` | framework-free TS/JS | React, Next.js, Hono, Rust |

Shared code must be runtime-agnostic. If a type is only used by one app, keep it there.

## Environment files

- Commit `.env.example` with placeholders.
- Never commit `.env`, `.env.local`, or secrets.
- Frontend public variables must use the `NEXT_PUBLIC_` prefix and contain no secrets.
- Document required variables in the package README.

## Generated files

Do not edit `.next/`, `target/`, `pnpm-lock.yaml`, or generated agent blocks by hand.
The Next.js block in `apps/web/AGENTS.md` is maintained by `next dev`.

## CI expectations

When CI exists, it should run:

- `pnpm install --frozen-lockfile`
- `pnpm lint`
- `pnpm build`
- `cargo fmt --check`, `cargo clippy`, `cargo test` for the Rust service.

Keep CI fast; cache pnpm and Cargo artifacts.

## Change hygiene

- Keep one logical change per commit/PR.
- Update docs when commands, contracts, or folder structure change.
- Do not move files across packages without updating imports, aliases, and docs.
- Prefer incremental migration over a big-bang rewrite.

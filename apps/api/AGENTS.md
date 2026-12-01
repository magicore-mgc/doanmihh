# AGENTS.md — apps/api

Scope: the standalone Hono backend. Read the root `AGENTS.md` first.

## Status: placeholder

This folder is intentionally empty of code. There is no API mounted anywhere yet; the
earlier temporary bridge was removed. Do not implement the standalone service until the
user explicitly asks.

## When implementation starts

- Package name: `@portfolio/api`.
- Runtime: Node.js (or the target runtime) with Hono.
- Version public routes under `/v1`.
- Keep route handlers thin; business logic goes in `src/lib/` or a service module.
- Validate input at the boundary (`zod` + `@hono/zod-validator` once added).
- Return `{ "error": { "code": "...", "message": "..." } }` for errors.
- Read secrets from environment bindings, never from source.
- Add tests with Hono's `app.request()`.

## Boundaries

- May import from `packages/shared`.
- Must not import from `apps/web` or `services/engine` source.
- No framework UI dependencies.

## Comments

Every code line must have `// VI: ... | EN: ...`. See the root bilingual-comments skill.

## Planned structure

```text
src/
├── routes/        # one file per resource
├── middleware/    # auth, logging, rate limit, CORS
├── lib/           # env, errors, response helpers
└── types/         # request/response types
tests/
docs/
```

## Implementation checklist

- [ ] Create `package.json` and scripts.
- [ ] Add routes, validation, and error envelope.
- [ ] Add CORS, health, and request IDs.
- [ ] Add tests.
- [ ] Point the frontend at the new base URL.
- [ ] Document the contract.

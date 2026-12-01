---
name: hono-api
description: Use for Hono backend work in apps/api. Covers route organization, validation, error envelopes, security, tests, and the boundary with apps/web.
---

# Hono API

## Current state

- No API code exists. The earlier temporary bridge in `apps/web` was removed.
- `apps/api/` is a folder placeholder for the standalone Hono service.
- Do not implement the service until the user explicitly asks.

## Target layout (`apps/api`)

```text
apps/api/
├── src/
│   ├── routes/        # one file per resource
│   ├── middleware/    # auth, logging, rate limit, CORS
│   ├── lib/           # env, errors, response helpers
│   └── types/         # request/response types
├── tests/
└── docs/
```

## Conventions

- Use `new Hono().basePath("/api")` for the mounted bridge; a standalone service should
  use `/v1` versioning.
- Keep route handlers thin. Put business logic in a service module.
- Validate input at the boundary. Prefer `zod` + `@hono/zod-validator` once added.
- Return a consistent error envelope:

```json
{ "error": { "code": "NOT_FOUND", "message": "Project not found" } }
```

- Use correct status codes: `200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `422`,
  `429`, `500`.
- Never leak stack traces or internal paths to clients. Log them server-side.
- Read secrets from environment bindings (`c.env`), never from source.
- Add `Cache-Control` deliberately; do not cache authenticated responses.
- Add CORS only for known origins.
- Rate-limit public write endpoints before launch.
- Add request IDs for traceability.

## Tests

- Unit-test pure helpers and validation.
- Integration-test routes with `app.request()` (Hono's built-in test client).
- Cover happy path, validation failure, not-found, and unauthorized cases.
- Keep fixtures small and deterministic.

## Starting the service

When the user asks to build it:

1. Create `apps/api/package.json` (`@portfolio/api`) with Hono + dev scripts.
2. Add routes under `apps/api/src/routes/`.
3. Add a server entrypoint for Node (`@hono/node-server`) or the target runtime.
4. Update `apps/web` to call the API through an environment-based base URL.
5. Keep paths and response shapes stable.
6. Add CORS and health checks.
7. Document the contract and add tests before connecting the frontend.

## Verification

```bash
# From apps/api once it exists
pnpm --filter @portfolio/api test
pnpm --filter @portfolio/api build
```

Also check `GET /api/health` and `GET /api/projects` manually.

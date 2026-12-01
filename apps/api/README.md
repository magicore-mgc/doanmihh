# apps/api — Hono backend (placeholder)

This folder is the future home of the standalone Hono API.

**Status:** folder skeleton only. No code, no `package.json` yet.
There is currently no API mounted in `apps/web` either; the temporary bridge was removed.

## Why a separate folder

- Independent deployment and scaling.
- Clear boundary between UI and backend.
- Room for middleware, validation, tests, and OpenAPI docs.

## Planned layout

```text
src/
├── routes/        # one file per resource
├── middleware/    # auth, logging, rate limit, CORS
├── lib/           # env, errors, response helpers
└── types/         # request/response types
tests/
docs/
```

## Next step

Wait for the user's command, then:

1. Add `package.json` (`@portfolio/api`) and scripts.
2. Add a Hono app with `/v1` routes, health, validation, and error envelope.
3. Add tests.
4. Connect `apps/web` through an environment-based base URL.
5. Document the contract in `docs/`.

See `.agents/skills/hono-api/SKILL.md`.

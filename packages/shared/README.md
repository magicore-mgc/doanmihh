# packages/shared — shared contracts (placeholder)

Framework-free code shared by `apps/web` and `apps/api`.

**Status:** folder skeleton only. No code yet.

## Allowed

- TypeScript/JavaScript types and interfaces.
- Zod schemas (once zod is added).
- Constants and enums.
- Pure helpers with no side effects.

## Not allowed

- React, Next.js, Hono, or Rust imports.
- Browser-only or Node-only APIs.
- Secrets or environment-specific values.
- Runtime side effects.

## Planned layout

```text
src/
├── contracts/     # request/response types and schemas
└── constants/     # shared constants
```

## Rule of thumb

If only one app uses it, keep it in that app. Move it here when the second consumer
appears and the contract is stable.

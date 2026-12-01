# Conventions

## Bilingual comments (mandatory)

Every line of code carries a Vietnamese + English comment:

```js
// VI: Khai báo thời gian chờ tối đa. | EN: Declare the maximum timeout.
const timeoutMs = 5_000;
```

```jsx
{/* VI: Hiển thị trạng thái dự án. | EN: Render the project status. */}
<span>{project.status}</span>
```

```rust
// VI: Giới hạn số lượng tác vụ chạy song song. | EN: Limit concurrent tasks.
let limit = 8;
```

- Format: `VI: ... | EN: ...`.
- Use the comment syntax of the file type.
- Strict JSON cannot hold comments; use `.jsonc` or document the file.
- Blank lines, closing brackets, and generated files are exempt.
- See `.agents/skills/bilingual-comments/SKILL.md`.

## Naming

- Files and folders: `kebab-case` except React components (`PascalCase.jsx`).
- Components: `PascalCase`.
- Functions and variables: `camelCase`.
- Constants: `SCREAMING_SNAKE_CASE` only for true constants.
- Rust: `snake_case` functions/modules, `PascalCase` types, `SCREAMING_SNAKE_CASE` consts.
- API routes: plural nouns (`/projects`, `/contact`).
- Database tables: plural `snake_case`.

## JavaScript / Next.js

- Prefer Server Components; add `"use client"` at the smallest leaf.
- Use `@/` imports within `apps/web`.
- No default exports except pages, layouts, and components that need them.
- Handle loading and error states explicitly.
- Use early returns; avoid deep nesting.
- Keep side effects in `useEffect` or event handlers.
- Do not use `any` in shared contracts; use JSDoc or zod when validation matters.

## CSS / Tailwind

- Use design tokens: `bg-background`, `text-muted`, `border-line`, `text-accent`.
- Avoid arbitrary hex values; add a token instead.
- Mobile-first; use `sm:`, `md:`, `lg:` deliberately.
- Keep transitions short (150–300 ms) and respect reduced motion.
- Do not use `overflow-x: hidden` on `html`; use `clip` on `body` when needed.

## Rust

- `cargo fmt` and `clippy -D warnings` are mandatory.
- Prefer `thiserror` for typed errors; `anyhow` only at the binary boundary.
- No blocking calls in async; use `spawn_blocking`.
- No `unsafe` without a `// SAFETY:` proof.
- Bound channels, queues, and timeouts.
- Keep domain logic free of HTTP/DB types.

## API

- Validate input at the boundary.
- Return a consistent error envelope:

```json
{ "error": { "code": "NOT_FOUND", "message": "Project not found" } }
```

- Use correct status codes.
- Never leak stack traces or secrets.
- Add request IDs and structured logs.
- Version public endpoints (`/v1`).

## Testing

- API: unit tests for helpers, integration tests with `app.request()`.
- Rust: unit tests for domain, integration tests for HTTP, benchmarks for hot paths.
- UI: test critical logic and accessibility behavior; use a browser for visual checks.
- Every bug fix gets a regression test when practical.

## Git

- Conventional Commits: `feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`.
- One logical change per commit.
- Explain trade-offs in the body.
- Do not commit generated files, secrets, or `node_modules`.

## Documentation

- Update `docs/architecture.md` when boundaries change.
- Update the nearest `README.md` when commands or structure change.
- Keep `AGENTS.md` current; it is the source of truth for agents.

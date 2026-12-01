---
name: rust-engine
description: Use for the Rust service in services/engine. Covers when Rust is justified, Axum/Tokio structure, safety, error handling, performance measurement, testing, and integration with the Hono API.
---

# Rust Engine (`services/engine`)

## When Rust is justified

Use Rust only for measured CPU-bound or latency-sensitive work:

- Image/video/audio processing.
- Parsing, compression, or large-data transforms.
- Simulation or geometry work.
- Hot paths that profiling shows are too slow in Node.js.

Do not rewrite CRUD, simple JSON mapping, or UI logic in Rust.

## Current state

`services/engine/` is a folder placeholder. There is no `Cargo.toml` yet. Do not create
the crate until the user asks for the service.

## Planned layout

```text
services/engine/
├── Cargo.toml
├── src/
│   ├── main.rs        # Axum bootstrap, tracing, graceful shutdown
│   ├── api/           # HTTP handlers and DTOs
│   ├── domain/        # pure business logic
│   ├── infra/         # adapters (storage, queue, DB)
│   └── workers/       # background jobs
├── benches/           # criterion benchmarks
├── tests/             # integration tests
├── migrations/        # SQL migrations when a DB is added
└── docs/
```

## Stack (when implemented)

- Axum + Tokio for HTTP.
- Serde for JSON.
- `tracing` + `tracing-subscriber` for logs.
- `thiserror` for typed errors; `anyhow` only at the binary boundary.
- `criterion` for benchmarks.
- `utoipa` or a checked OpenAPI contract when the API stabilizes.

## Safety and correctness

- No `unsafe` without a `// SAFETY:` comment explaining the invariant.
- Never block the async runtime: use `spawn_blocking` for CPU/IO-blocking work.
- Bound queues and channels; add timeouts to every external call.
- Validate all input at the HTTP boundary; reject unknown fields when appropriate.
- Return structured errors, not panics. A panic should never be a client error path.
- Use `Arc` deliberately; avoid shared mutable state without synchronization.
- Log with context and request IDs; never log secrets or raw personal data.

## API contract

- Version routes (`/v1/...`) and keep JSON stable.
- Health endpoint: `GET /health` (liveness) and `GET /ready` (dependencies).
- Use explicit status codes and a consistent error shape matching the Hono API.
- Document request/response examples in `services/engine/docs/`.

## Performance workflow

1. Measure the current Node.js implementation.
2. Write a benchmark or a reproducible load test.
3. Implement the smallest Rust path that improves the measured bottleneck.
4. Compare before/after with numbers.
5. Keep a regression benchmark in CI when the service exists.

## Testing and quality gates

```bash
cargo fmt --check
cargo clippy --all-targets --all-features -- -D warnings
cargo test
cargo bench   # only when benchmarks exist
```

Add integration tests for the HTTP layer and unit tests for pure domain logic.

## Integration with Hono

Prefer HTTP/JSON between Hono and the Rust engine:

- Keeps deployments independent.
- Avoids FFI complexity and memory-safety risk.
- Allows the Rust service to scale separately.

Use FFI only if profiling proves HTTP overhead is the bottleneck, and document the
ownership/lifetime contract.

## Bilingual comments

Every line of Rust must use `// VI: ... | EN: ...`, including struct fields and match arms
where syntax allows. See `.agents/skills/bilingual-comments/SKILL.md`.

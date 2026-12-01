# services/engine — Rust service (placeholder)

This folder is reserved for the Rust service that will handle measured heavy tasks.

**Status:** folder skeleton only. No `Cargo.toml`, no code yet.

## Why Rust

Use Rust when profiling proves a bottleneck in:

- media processing,
- large parsing/compression,
- simulation or geometry,
- hot paths that must be fast and predictable.

Do not rewrite simple CRUD or UI logic here.

## Planned layout

```text
src/
├── main.rs        # Axum bootstrap, tracing, graceful shutdown
├── api/           # handlers and DTOs
├── domain/        # pure business logic
├── infra/         # storage, queue, DB adapters
└── workers/       # background jobs
benches/
tests/
migrations/
docs/
```

## Planned stack

- Axum + Tokio
- Serde
- tracing
- thiserror
- criterion (benchmarks)

## Integration

Prefer HTTP/JSON between Hono and Rust. Keep deployments independent and the contract
versioned (`/v1`). Use FFI only with a measured justification.

## Next step

Wait for the user's command, then:

1. Create the Cargo workspace/crate.
2. Add `/health`, `/ready`, and the first measured endpoint.
3. Add tests and a benchmark.
4. Document the contract in `docs/`.

See `.agents/skills/rust-engine/SKILL.md`.

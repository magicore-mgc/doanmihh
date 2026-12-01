# AGENTS.md — services/engine

Scope: the Rust service. Read the root `AGENTS.md` first.

## Status: placeholder

This folder is intentionally empty of code. There is no `Cargo.toml` yet. Do not create the
crate until the user explicitly asks for the Rust service.

## Purpose

Rust is reserved for measured heavy work: media processing, parsing, compression,
simulation, or hot paths that profiling shows are too slow in Node.js. Do not rewrite
simple CRUD here.

## When implementation starts

- Axum + Tokio + Serde + tracing + thiserror.
- Pure domain logic in `src/domain/`; adapters in `src/infra/`.
- HTTP API versioned under `/v1`; health endpoints `/health` and `/ready`.
- Timeouts and bounded queues for every external call.
- No `unsafe` without a `// SAFETY:` comment.
- No blocking work on the async runtime; use `spawn_blocking`.
- Benchmark before/after with `criterion`.

## Quality gates

```bash
cargo fmt --check
cargo clippy --all-targets --all-features -- -D warnings
cargo test
cargo bench
```

## Boundaries

- Rust crates only; do not import JS/TS packages.
- Integrate with Hono over HTTP/JSON first. FFI requires a measured justification.
- Do not put secrets in logs or source.

## Comments

Every code line must have `// VI: ... | EN: ...`. See the root bilingual-comments skill.

## Planned structure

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

# infra — deployment assets

**Status:** folder skeleton only. No deployment code yet.

```text
infra/
├── docker/        # Dockerfiles and compose files
├── deploy/        # platform-specific deployment config
└── scripts/       # operational scripts
```

## Planned

- Multi-stage Dockerfile for `apps/web`.
- Dockerfile for `apps/api` when it exists.
- Multi-stage Rust build for `services/engine` when it exists.
- Compose file for local API + Rust + database.
- Deployment scripts with environment validation.

Do not commit secrets. Use environment variables and document them in `.env.example`.

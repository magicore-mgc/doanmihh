# Portfolio Monorepo

> Trạng thái: `apps/web` đã scaffold Next.js 16 với **trang starter mặc định** của
> `create-next-app`. Portfolio UI chưa build. `apps/api`, `services/engine`,
> `packages/shared` vẫn là placeholder.
> Không tự ý build thêm cho đến khi có yêu cầu cụ thể.

Repo này là bộ khung để phát triển portfolio theo hướng full-stack, tách rõ frontend,
backend và phần xử lý nặng bằng Rust.

## Stack dự kiến

| Layer | Công nghệ |
| --- | --- |
| Frontend | Next.js (App Router, JavaScript), React, Tailwind CSS, Three.js |
| Backend | Hono (Node.js) |
| Heavy compute | Rust (Axum + Tokio) |
| Shared | Contract/constant dùng chung, không phụ thuộc framework |
| Tooling | pnpm workspaces |

## Cấu trúc

```text
portfolio-website/
├── apps/
│   ├── web/                  # Next.js 16 (starter mặc định, UI portfolio chưa build)
│   │   ├── app/              # layout.js, page.js, routes
│   │   ├── components/       # ui, layout, sections, three, forms
│   │   ├── hooks/            # custom React hooks
│   │   ├── lib/              # api, seo, three integrations
│   │   ├── services/         # domain API calls
│   │   ├── styles/           # globals.css, tokens
│   │   ├── public/           # static files
│   │   ├── tests/            # unit, integration, e2e
│   │   └── docs/             # folder-structure.md, ADRs
│   └── api/                  # Hono backend (placeholder, chưa có code)
│       ├── src/
│       │   ├── routes/
│       │   ├── middleware/
│       │   ├── lib/
│       │   └── types/
│       ├── tests/
│       └── docs/
├── services/
│   └── engine/               # Rust service (placeholder, chưa có Cargo.toml)
│       ├── src/
│       │   ├── api/
│       │   ├── domain/
│       │   ├── infra/
│       │   └── workers/
│       ├── benches/
│       ├── tests/
│       ├── migrations/
│       └── docs/
├── packages/
│   └── shared/               # contract/constant dùng chung (placeholder)
│       └── src/
│           ├── contracts/
│           └── constants/
├── docs/                     # kiến trúc, quy ước, roadmap
├── infra/                    # docker, deploy, scripts
├── .agents/skills/           # Cloudflare-style Agent Skills
├── .claude/agents/           # Anthropic-style subagents
├── AGENTS.md                 # rule cho Codex / agent chung
├── CLAUDE.md                 # entrypoint cho Claude Code
└── pnpm-workspace.yaml
```

## Lệnh chạy

Từ root repository:

```bash
pnpm install
pnpm dev       # Next.js tại http://localhost:3000
pnpm lint
pnpm build
pnpm start
```

Hiện chỉ `apps/web` có script. `apps/api` và `services/engine` chưa có package.

## Khi bắt đầu code

1. Chờ yêu cầu cụ thể về UI, nội dung, màu sắc, section.
   Cấu trúc folder FE chi tiết: `apps/web/docs/folder-structure.md`.
2. Next.js đã được scaffold; thay trang starter khi có yêu cầu, không tự ý đổi.
3. Đọc `AGENTS.md`, rule riêng của package và skill tương ứng.
4. Mọi dòng code mới phải có comment song ngữ:

```js
// VI: Khai báo số dự án hiển thị. | EN: Declare how many projects to render.
const limit = 6;
```

## Rule AI

- **Codex / agent chung:** `AGENTS.md` + `AGENTS.md` trong từng package.
- **Claude Code:** `CLAUDE.md` (import `AGENTS.md`) + subagent trong `.claude/agents/`.
- **Cloudflare-style skills:** `.agents/skills/*/SKILL.md`, chọn theo task.

## Docs

- `docs/architecture.md` — boundary, kiến trúc đích, luồng request.
- `docs/conventions.md` — naming, code style, API, Git, testing.
- `docs/roadmap.md` — các phase và trạng thái hiện tại.

## Lưu ý

- UI/portfolio tự build trước đó đã được xoá theo yêu cầu; chỉ còn trang starter mặc định
  của Next.js.
- Không tự ý dựng lại UI, API hay Rust service khi chưa có chỉ đạo.
- `package.json` và `jsconfig.json` là JSON thuần, không thể chứa comment; xem ghi chú
  trong `apps/web/README.md`.

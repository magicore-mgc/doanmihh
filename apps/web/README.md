# apps/web — Frontend

Next.js 16 App Router (JavaScript) + React 19 + Tailwind CSS v4, scaffolded from
`create-next-app`. Trang hiện tại là **starter mặc định**; portfolio UI chưa được build.

## Chạy

Từ root repository:

```bash
pnpm install
pnpm dev       # http://localhost:3000
pnpm lint
pnpm build
pnpm start
```

Hoặc chạy riêng package:

```bash
pnpm --filter @portfolio/web dev
```

## Cấu trúc

```text
apps/web/
├── app/              # routes, layout, metadata
├── components/       # ui, layout, sections, three, forms
├── hooks/            # custom React hooks
├── lib/              # api, seo, three integrations
├── services/         # domain API calls
├── styles/           # globals.css, tokens
├── public/           # static files
├── tests/            # unit, integration, e2e
└── docs/             # folder-structure.md, ADRs
```

Chi tiết từng folder: [`docs/folder-structure.md`](./docs/folder-structure.md).

## File đã scaffold

- `app/layout.js` — layout gốc, import `@/styles/globals.css`.
- `app/page.js` — trang starter mặc định của `create-next-app`.
- `app/favicon.ico` — favicon mặc định.
- `styles/globals.css` — CSS toàn cục, đã chuyển ra khỏi `app/`.
- `next.config.mjs` — Cache Components, partial prefetching, Tailwind loader.
- `eslint.config.mjs` — flat config dùng `eslint-config-next`.
- `jsconfig.json` — alias `@/*` → `apps/web/*`.
- `package.json` — package `@portfolio/web`.
- `public/*.svg` — logo mặc định của starter.

`package.json` và `jsconfig.json` là JSON thuần nên không thể chứa comment; tài liệu
này thay cho comment trong hai file đó.

## Quy ước

- Không thêm `app/globals.css`; CSS toàn cục nằm ở `styles/globals.css`.
- Mọi dòng code mới phải có comment song ngữ `VI: ... | EN: ...`.
- Không tự ý đổi UI portfolio khi chưa có yêu cầu.
- Không import từ `apps/api` hoặc `services/engine`.
- Không commit secret.

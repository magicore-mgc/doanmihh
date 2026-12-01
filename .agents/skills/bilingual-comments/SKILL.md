---
name: bilingual-comments
description: Mandatory for every code change in this repository. Explains the required Vietnamese + English comment on each line of code, with syntax-specific formats, examples, and the few allowed exceptions.
---

# Bilingual Comments (VI + EN)

## When to use

Always. Every new file and every line you modify must be commented in Vietnamese and
English. This is a product requirement, not a style preference.

## The format

Use one separator and both languages on the same comment:

```text
VI: <nghĩa tiếng Việt> | EN: <English meaning>
```

The `VI:` and `EN:` labels are required so a reader can scan either language.

## Syntax by file type

| File type | Comment style |
| --- | --- |
| `.js`, `.jsx`, `.mjs`, `.ts`, `.tsx` | `// VI: ... | EN: ...` |
| JSX children/attributes | `{/* VI: ... | EN: ... */}` on the line above |
| `.css` | `/* VI: ... | EN: ... */` |
| `.rs` | `// VI: ... | EN: ...` |
| `.sql` | `-- VI: ... | EN: ...` |
| `.yaml`, `.yml`, `.toml` | `# VI: ... | EN: ...` |
| `.html` | `<!-- VI: ... | EN: ... -->` |
| `.json` | Not valid. Use `.jsonc`, or document the file in the nearest `README.md`. |

## Examples

```js
// VI: Nhập hàm lấy dữ liệu từ module API. | EN: Import the data-fetching function from the API module.
import { getProjects } from "@/lib/api";

// VI: Khai báo số lượng dự án hiển thị. | EN: Declare how many projects to render.
const limit = 6;

// VI: Lấy danh sách dự án đã giới hạn. | EN: Fetch the limited project list.
const projects = await getProjects({ limit });

// VI: Trả về dự án đầu tiên nếu có. | EN: Return the first project when present.
return projects[0] ?? null;
```

```jsx
{/* VI: Hiển thị tiêu đề dự án. | EN: Render the project title. */}
<h3 className="text-xl font-medium">{project.title}</h3>

{/* VI: Hiển thị mô tả dự án. | EN: Render the project description. */}
<p className="mt-3 text-sm text-muted">{project.description}</p>
```

```rust
// VI: Khai báo bán kính của vòng tròn. | EN: Declare the radius of the ring.
let radius = 2.0_f64;

// VI: Tính chu vi từ bán kính. | EN: Compute the circumference from the radius.
let circumference = 2.0 * std::f64::consts::PI * radius;
```

```css
/* VI: Đặt màu nền tối cho toàn trang. | EN: Set the dark background for the page. */
body {
  /* VI: Áp dụng biến màu nền. | EN: Apply the background color token. */
  background: var(--background);
}
```

## What counts as "every line"

- Every non-empty line that declares, imports, renders, or executes something.
- Multi-line expressions: comment each meaningful line where syntax allows; otherwise put
  one bilingual comment directly above the block and comment each subsequent line.
- Closing brackets, closing tags, and blank lines may be left uncommented when a comment
  would make the code unreadable.
- Generated files, lockfiles, and vendor code are exempt. Never hand-edit them.
- Markdown and documentation do not need line-by-line comments.

## Quality bar

- Explain **why** or **what it means**, not just the syntax.
- Keep comments short but specific: `VI: ... | EN: ...`.
- Do not paste secrets, tokens, or personal data into comments.
- Keep both languages semantically equivalent. If the Vietnamese is vague, fix it.
- When a line is intentionally unusual, say why in both languages.

## Checklist

- [ ] Every new/changed code line has `VI:` and `EN:`.
- [ ] The correct comment syntax is used for the file type.
- [ ] Comments are accurate and not copy-pasted from another line.
- [ ] No comments were added to strict JSON.
- [ ] Existing untouched files are left alone unless the task includes a retrofit.

// VI: Nhập các hàm dựng dòng và đoạn chữ dùng chung. | EN: Import the shared line and segment builders.
import { command, external, line, paragraph, text } from "./lines.js";
// VI: Nhập tên người dùng và tên máy để dựng chuỗi nhắc lệnh. | EN: Import the user and host names used to build the prompt.
import { HOST_NAME, USER_NAME } from "./identity.js";

// VI: Đường dẫn gốc của hệ thống tệp ả lập. | EN: Root path of the virtual file system.
export const HOME_PATH = "~";

// VI: Toàn bộ cây thư mục ả lập, khoá là đường dẫn tuyệt đối tính từ gốc. | EN: The whole virtual tree, keyed by absolute path from the root.
export const NODES = {
  // VI: Thư mục gốc chứa các mục chính của portfolio. | EN: Root directory holding the portfolio's main sections.
  "~": {
    // VI: Đây là thư mục. | EN: This node is a directory.
    kind: "dir",
    // VI: Tên hiển thị. | EN: Display name.
    label: "~",
    // VI: Các mục con trực tiếp. | EN: Immediate child names.
    children: ["home", "about", "work", "contact"],
  },

  // VI: Mục home, nơi chứa blog. | EN: The home section, which holds the blog.
  "~/home": {
    // VI: Đây là thư mục. | EN: This node is a directory.
    kind: "dir",
    // VI: Tên hiển thị. | EN: Display name.
    label: "home",
    // VI: Chỉ chứa thư mục blogs. | EN: Contains only the blogs directory.
    children: ["blogs"],
    // VI: Nội dung giới thiệu khi bước vào. | EN: Intro content shown on entry.
    lines: [
      // VI: Tiêu đề mục. | EN: Section heading.
      line(text("home", "bright")),
      // VI: Dòng trống tách ý. | EN: Blank separator line.
      line(text("")),
      // VI: Mô tả ngắn. | EN: Short description.
      ...paragraph("The front door. Everything written here lives under this directory."),
    ],
  },

  // VI: Thư mục chứa các bài viết. | EN: Directory holding the written posts.
  "~/home/blogs": {
    // VI: Đây là thư mục. | EN: This node is a directory.
    kind: "dir",
    // VI: Tên hiển thị. | EN: Display name.
    label: "blogs",
    // VI: Hai bài viết mẫu. | EN: Two placeholder posts.
    children: ["hello-world", "building-a-crt-portfolio"],
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/home/blogs",
    // VI: Nội dung khi bước vào. | EN: Content shown on entry.
    lines: [
      // VI: Tiêu đề mục. | EN: Section heading.
      line(text("~/home/blogs", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Gợi ý chọn bài. | EN: Hint to pick a post.
      line(text("Two posts so far. Run "), command("cat <name>", "cat hello-world"), text(" or click a title.")),
    ],
  },

  // VI: Bài viết mẫu thứ nhất. | EN: First placeholder post.
  "~/home/blogs/hello-world": {
    // VI: Đây là tệp. | EN: This node is a file.
    kind: "file",
    // VI: Tên hiển thị. | EN: Display name.
    label: "hello-world",
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/home/blogs/hello-world",
    // VI: Nội dung bài viết. | EN: Post content.
    lines: [
      // VI: Tiêu đề bài. | EN: Post title.
      line(text("hello world", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Thông tin phụ. | EN: Secondary metadata.
      line(text("2026-12-01  ·  2 min read", "dim")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Thân bài. | EN: Body text.
      ...paragraph("Placeholder post. Replace this copy with the first real entry once the writing section is designed."),
    ],
  },

  // VI: Bài viết mẫu thứ hai. | EN: Second placeholder post.
  "~/home/blogs/building-a-crt-portfolio": {
    // VI: Đây là tệp. | EN: This node is a file.
    kind: "file",
    // VI: Tên hiển thị. | EN: Display name.
    label: "building-a-crt-portfolio",
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/home/blogs/building-a-crt-portfolio",
    // VI: Nội dung bài viết. | EN: Post content.
    lines: [
      // VI: Tiêu đề bài. | EN: Post title.
      line(text("building a CRT portfolio", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Thông tin phụ. | EN: Secondary metadata.
      line(text("2026-12-01  ·  4 min read", "dim")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Thân bài. | EN: Body text.
      ...paragraph("Placeholder post about drawing a terminal into a curved WebGL screen, then hit-testing clicks through the curvature."),
    ],
  },

  // VI: Trang giới thiệu bản thân. | EN: The about page.
  "~/about": {
    // VI: Đây là tệp. | EN: This node is a file.
    kind: "file",
    // VI: Tên hiển thị. | EN: Display name.
    label: "about",
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/about",
    // VI: Nội dung giới thiệu, dùng thông tin tạm. | EN: About content using placeholder details.
    lines: [
      // VI: Tiêu đề mục. | EN: Section heading.
      line(text("about", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Tên. | EN: Name.
      line(text("name      ", "dim"), text("Doan Minh")),
      // VI: Vai trò. | EN: Role.
      line(text("role      ", "dim"), text("Frontend engineer")),
      // VI: Nơi ở. | EN: Location.
      line(text("location  ", "dim"), text("Vietnam")),
      // VI: Công nghệ chính. | EN: Main stack.
      line(text("stack     ", "dim"), text("Next.js · React · Tailwind · WebGL · Hono · Rust")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Ghi chú thay nội dung. | EN: Note about replacing the copy.
      ...paragraph("Placeholder copy. Replace with the real biography.", "dim"),
    ],
  },

  // VI: Thư mục dự án. | EN: The projects directory.
  "~/work": {
    // VI: Đây là thư mục. | EN: This node is a directory.
    kind: "dir",
    // VI: Tên hiển thị. | EN: Display name.
    label: "work",
    // VI: Hai dự án mẫu. | EN: Two placeholder projects.
    children: ["portfolio-website", "crt-terminal"],
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/work",
    // VI: Nội dung khi bước vào. | EN: Content shown on entry.
    lines: [
      // VI: Tiêu đề mục. | EN: Section heading.
      line(text("work", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Gợi ý xem chi tiết. | EN: Hint to open a project.
      line(text("Two projects. Click a name or run "), command("cat <name>", "cat portfolio-website"), text(".")),
    ],
  },

  // VI: Dự án website portfolio. | EN: The portfolio website project.
  "~/work/portfolio-website": {
    // VI: Đây là tệp. | EN: This node is a file.
    kind: "file",
    // VI: Tên hiển thị. | EN: Display name.
    label: "portfolio-website",
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/work/portfolio-website",
    // VI: Nội dung mô tả dự án. | EN: Project description content.
    lines: [
      // VI: Tiêu đề dự án. | EN: Project title.
      line(text("portfolio-website", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Năm và vai trò. | EN: Year and role.
      line(text("2026  ·  design and build", "dim")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Mô tả. | EN: Description.
      ...paragraph("A monorepo portfolio: Next.js frontend, Hono API, Rust service for measured heavy work."),
    ],
  },

  // VI: Dự án terminal CRT. | EN: The CRT terminal project.
  "~/work/crt-terminal": {
    // VI: Đây là tệp. | EN: This node is a file.
    kind: "file",
    // VI: Tên hiển thị. | EN: Display name.
    label: "crt-terminal",
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/work/crt-terminal",
    // VI: Nội dung mô tả dự án. | EN: Project description content.
    lines: [
      // VI: Tiêu đề dự án. | EN: Project title.
      line(text("crt-terminal", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Năm và vai trò. | EN: Year and role.
      line(text("2026  ·  WebGL experiment", "dim")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Mô tả. | EN: Description.
      ...paragraph("The shell you are reading now: a monospace canvas pushed through a curved CRT shader, with pointer hit-testing inverted through the same curve."),
    ],
  },

  // VI: Trang liên hệ. | EN: The contact page.
  "~/contact": {
    // VI: Đây là tệp. | EN: This node is a file.
    kind: "file",
    // VI: Tên hiển thị. | EN: Display name.
    label: "contact",
    // VI: Đường dẫn trang tương ứng sau này. | EN: Corresponding page route for later.
    route: "/contact",
    // VI: Nội dung liên hệ với liên kết ngoài. | EN: Contact content with external links.
    lines: [
      // VI: Tiêu đề mục. | EN: Section heading.
      line(text("contact", "bright")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Địa chỉ email bấm được. | EN: Clickable email address.
      line(text("email     ", "dim"), external("hello@example.com", "mailto:hello@example.com")),
      // VI: Hồ sơ GitHub bấm được. | EN: Clickable GitHub profile.
      line(text("github    ", "dim"), external("github.com/doanminh", "https://github.com/")),
      // VI: Hồ sơ LinkedIn bấm được. | EN: Clickable LinkedIn profile.
      line(text("linkedin  ", "dim"), external("linkedin.com/in/doanminh", "https://www.linkedin.com/")),
      // VI: Dòng trống. | EN: Blank line.
      line(text("")),
      // VI: Ghi chú thay thông tin. | EN: Note about replacing the details.
      ...paragraph("Placeholder details. Replace with the real addresses.", "dim"),
    ],
  },
};

// VI: Lấy nút tương ứng với một đường dẫn. | EN: Get the node matching a path.
export function getNode(path) {
  // VI: Trả về nút hoặc undefined nếu không tồn tại. | EN: Return the node or undefined when missing.
  return NODES[path];
}

// VI: Ghép đường dẫn của nút con từ nút cha và tên. | EN: Join a child path from the parent path and name.
export function childPath(parent, name) {
  // VI: Gốc thì chỉ nối một cấp. | EN: The root only needs a single level.
  return parent === HOME_PATH ? `${HOME_PATH}/${name}` : `${parent}/${name}`;
}

// VI: Quy đổi đường dẫn người dùng nhập thành đường dẫn tuyệt đối. | EN: Resolve a user-supplied path into an absolute path.
export function resolvePath(cwd, target) {
  // VI: Không nhập gì thì giữ nguyên thư mục hiện tại. | EN: With no input, keep the current directory.
  if (!target) return cwd;
  // VI: Đường dẫn bắt đầu bằng ~ được tính từ gốc. | EN: Paths starting with ~ are resolved from the root.
  const absolute = target.startsWith("~");
  // VI: Ngăn xếp thư mục, rỗng nghĩa là đang ở gốc. | EN: Directory stack, empty meaning the root.
  const stack = absolute || cwd === HOME_PATH ? [] : cwd.slice(2).split("/");
  // VI: Bỏ tiền tố ~/ rồi tách từng cấp. | EN: Strip the ~/ prefix then split into levels.
  const parts = (absolute ? target.replace(/^~\/?/, "") : target).split("/");
  // VI: Duyệt từng cấp. | EN: Walk through each level.
  for (const part of parts) {
    // VI: Bỏ qua chuỗi rỗng và dấu chấm. | EN: Skip empty pieces and the dot entry.
    if (!part || part === ".") continue;
    // VI: Hai chấm nghĩa là lùi lên một cấp. | EN: Two dots mean going up one level.
    if (part === "..") {
      // VI: Lùi ngăn xếp, không vượt quá gốc. | EN: Pop the stack, never above the root.
      stack.pop();
      // VI: Sang cấp kế tiếp. | EN: Continue with the next level.
      continue;
    }
    // VI: Đi xuống một cấp. | EN: Descend one level.
    stack.push(part);
  }
  // VI: Ghép lại thành đường dẫn tuyệt đối. | EN: Join the stack back into an absolute path.
  return stack.length ? `${HOME_PATH}/${stack.join("/")}` : HOME_PATH;
}

// VI: Liệt kê các nút con của một thư mục. | EN: List the child nodes of a directory.
export function listChildren(path) {
  // VI: Lấy nút hiện tại. | EN: Read the current node.
  const node = NODES[path];
  // VI: Không phải thư mục thì không có gì để liệt kê. | EN: A non-directory has nothing to list.
  if (!node || node.kind !== "dir") return [];
  // VI: Ghép thông tin của từng nút con. | EN: Build the details for each child.
  return (node.children ?? []).map((name) => {
    // VI: Tính đường dẫn tuyệt đối của nút con. | EN: Compute the child's absolute path.
    const path = childPath(path, name);
    // VI: Lấy nút con để đọc nhãn và loại. | EN: Read the child node for its label and kind.
    const child = NODES[path];
    // VI: Trả về thông tin cần cho việc hiển thị. | EN: Return the information needed for display.
    return { name, path, label: child?.label ?? name, kind: child?.kind ?? "file" };
  });
}

// VI: Tạo chuỗi nhắc lệnh theo thư mục hiện tại. | EN: Build the prompt string for the current directory.
export function promptFor(cwd) {
  // VI: Hiển thị đường dẫn tuyệt đối để người dùng luôn biết mình đang ở đâu. | EN: Show the absolute path so the user always knows where they are.
  return `${USER_NAME}@${HOST_NAME}:${cwd}$ `;
}

// VI: Nhập các hàm truy vấn hệ thống tệp ả lập. | EN: Import the virtual file system queries.
import { HOME_PATH, getNode, listChildren, resolvePath } from "./file-system.js";
// VI: Nhập các hàm dựng dòng và đoạn chữ dùng chung. | EN: Import the shared line and segment builders.
import { command, line, text } from "./lines.js";
// VI: Nhập tên người dùng để trả lời whoami và thông điệp sudo. | EN: Import the user name for whoami and the sudo message.
import { USER_NAME } from "./identity.js";

// VI: Tạo một dòng báo lỗi kèm gợi ý chạy help. | EN: Build an error row with a hint to run help.
function failure(message) {
  // VI: Ghép thông điệp lỗi và liên kết trợ giúp. | EN: Join the error message with the help link.
  return { lines: [line(text(message, "error"), text("  run "), command("help", "help"))] };
}

// VI: Tạo một dòng mô tả lệnh trong bảng trợ giúp. | EN: Build one command description row for the help table.
function entry(name, description) {
  // VI: Canh nhãn theo cột cố định để bảng thẳng hàng. | EN: Pad the label to a fixed column so the table aligns.
  return line(text(`  ${name.padEnd(14)}`, "link"), text(description, "dim"));
}

// VI: Tạo dòng gợi ý dẫn tới một lệnh có thể bấm. | EN: Build a hint row that points at a clickable command.
function hint(prefix, label, run, suffix = "") {
  // VI: Ghép phần dẫn, liên kết và phần kết. | EN: Join the lead-in, the link, and the trailing text.
  return line(text(prefix, "dim"), command(label, run), text(suffix, "dim"));
}

// VI: Bảng lệnh của shell, mỗi hàm nhận tham số và bối cảnh hiện tại. | EN: The shell command table; each handler receives arguments and the current context.
const COMMANDS = {
  // VI: In bảng trợ giúp. | EN: Print the help table.
  help() {
    // VI: Trả về danh sách dòng mô tả toàn bộ lệnh. | EN: Return the rows describing every command.
    return {
      lines: [
        line(text("portfolio shell  ·  commands", "bright")),
        line(text("")),
        entry("ls [path]", "list a directory"),
        entry("cd <path>", "change directory"),
        entry("cat <path>", "read a file"),
        entry("pwd", "print the working directory"),
        entry("history", "show recent commands"),
        entry("clear", "clear the screen"),
        entry("whoami", "print the current user"),
        entry("date", "print the current date"),
        entry("help", "show this list"),
        line(text("")),
        line(text("paths start at ", "dim"), command("~", "cd ~"), text(". try ", "dim"), command("cd home/blogs", "cd home/blogs"), text(" or ", "dim"), command("cat about", "cat about"), text(".", "dim")),
        line(text("")),
        line(text("tip: ", "dim"), text("click any highlighted word, or press ", "dim"), text("tab", "bright"), text(" to complete a path.", "dim")),
      ],
    };
  },

  // VI: Liệt kê nội dung một thư mục. | EN: List the contents of a directory.
  ls(args, ctx) {
    // VI: Đường dẫn cần liệt kê, mặc định là thư mục hiện tại. | EN: Path to list, defaulting to the current directory.
    const target = args[0] ? resolvePath(ctx.cwd, args[0]) : ctx.cwd;
    // VI: Lấy nút tương ứng. | EN: Read the matching node.
    const node = getNode(target);
    // VI: Báo lỗi khi đường dẫn không tồn tại. | EN: Report an error when the path does not exist.
    if (!node) return failure(`ls: cannot access '${args[0]}': No such file or directory`);
    // VI: Với tệp thì chỉ in tên tệp. | EN: For a file, just print its name.
    if (node.kind !== "dir") return { lines: [line(text(node.label, "bright"))] };
    // VI: Lấy danh sách mục con. | EN: Read the child entries.
    const children = listChildren(target);
    // VI: Thư mục rỗng thì báo rỗng. | EN: Report an empty directory.
    if (!children.length) return { lines: [line(text("(empty)", "dim"))] };
    // VI: Mỗi mục con thành một dòng có thể bấm để mở. | EN: Turn each child into a clickable row.
    return {
      lines: children.map((child) =>
        line(
          text(child.kind === "dir" ? "drwxr-xr-x  " : "-rw-r--r--  ", "dim"),
          command(child.kind === "dir" ? `${child.label}/` : child.label, `${child.kind === "dir" ? "cd" : "cat"} ${child.path}`),
        ),
      ),
    };
  },

  // VI: Đổi thư mục hiện tại. | EN: Change the current directory.
  cd(args, ctx) {
    // VI: Không có tham số thì về thư mục gốc. | EN: With no argument, go to the home directory.
    const target = args.length ? resolvePath(ctx.cwd, args[0]) : HOME_PATH;
    // VI: Lấy nút tương ứng. | EN: Read the matching node.
    const node = getNode(target);
    // VI: Báo lỗi khi thư mục không tồn tại. | EN: Report an error when the directory does not exist.
    if (!node) return failure(`cd: no such file or directory: ${args[0]}`);
    // VI: Báo lỗi khi đích là một tệp. | EN: Report an error when the target is a file.
    if (node.kind !== "dir") return failure(`cd: not a directory: ${args[0]}`);
    // VI: Trả về thư mục mới kèm phần giới thiệu của nó. | EN: Return the new directory together with its intro content.
    return { cwd: target, lines: node.lines ?? [] };
  },

  // VI: Đọc nội dung một tệp. | EN: Read the contents of a file.
  cat(args, ctx) {
    // VI: Thiếu tham số thì in cách dùng. | EN: Print usage when the argument is missing.
    if (!args.length) return { lines: [hint("usage: ", "cat <path>", "cat about")] };
    // VI: Tính đường dẫn tuyệt đối của tệp. | EN: Resolve the file's absolute path.
    const target = resolvePath(ctx.cwd, args[0]);
    // VI: Lấy nút tương ứng. | EN: Read the matching node.
    const node = getNode(target);
    // VI: Báo lỗi khi tệp không tồn tại. | EN: Report an error when the file does not exist.
    if (!node) return failure(`cat: ${args[0]}: No such file or directory`);
    // VI: Báo lỗi khi đích là thư mục. | EN: Report an error when the target is a directory.
    if (node.kind === "dir") return failure(`cat: ${args[0]}: Is a directory`);
    // VI: Trả về nội dung tệp, hoặc ghi chú rỗng. | EN: Return the file body, or an empty note.
    return { lines: node.lines ?? [line(text("(empty file)", "dim"))] };
  },

  // VI: In thư mục làm việc hiện tại. | EN: Print the current working directory.
  pwd(args, ctx) {
    // VI: Trả về đúng đường dẫn đang đứng. | EN: Return the exact current path.
    return { lines: [line(text(ctx.cwd))] };
  },

  // VI: In tên người dùng hiện tại. | EN: Print the current user name.
  whoami() {
    // VI: Shell luôn trả về chủ nhân portfolio. | EN: The shell always answers with the portfolio owner.
    return { lines: [line(text(USER_NAME))] };
  },

  // VI: In ngày giờ hiện tại. | EN: Print the current date and time.
  date() {
    // VI: Dùng định dạng UTC quen thuộc của lệnh date. | EN: Use the familiar UTC format of the date command.
    return { lines: [line(text(new Date().toUTCString()))] };
  },

  // VI: In lịch sử lệnh đã chạy. | EN: Print the command history.
  history(args, ctx) {
    // VI: Không có lệnh nào thì báo rỗng. | EN: Report an empty history.
    if (!ctx.history.length) return { lines: [line(text("(no commands yet)", "dim"))] };
    // VI: Chỉ hiển thị 30 lệnh gần nhất. | EN: Show only the latest 30 commands.
    const recent = ctx.history.slice(-30);
    // VI: Đánh số và cho bấm để chạy lại. | EN: Number each entry and make it clickable to run again.
    return {
      lines: recent.map((item, index) =>
        line(text(`${String(ctx.history.length - recent.length + index + 1).padStart(3)}  `, "dim"), command(item, item)),
      ),
    };
  },

  // VI: Xoá toàn bộ màn hình. | EN: Clear the whole screen.
  clear() {
    // VI: Báo cho bộ xử lý biết cần xoá lịch sử. | EN: Tell the reducer to wipe the scrollback.
    return { lines: [], clear: true };
  },

  // VI: Bí danh quen thuộc của clear trên Windows. | EN: The familiar Windows alias for clear.
  cls() {
    // VI: Dùng chung hành vi với clear. | EN: Share the behaviour of clear.
    return { lines: [], clear: true };
  },

  // VI: Trò đùa khi người dùng thử quyền quản trị. | EN: A joke for when the user tries administrator rights.
  sudo() {
    // VI: Thông điệp từ chối quen thuộc. | EN: The familiar refusal message.
    return { lines: [line(text(`${USER_NAME} is not in the sudoers file. This incident has been reported.`, "error")), line(text("")), hint("instead, try ", "cat contact", "cat contact", " to reach a human.")] };
  },

  // VI: Thoát shell, nhưng không thật sự thoát. | EN: Exit the shell, but not really.
  exit() {
    // VI: Giả vờ đóng kết nối rồi mời quay lại. | EN: Pretend to close the connection, then invite the user back.
    return {
      lines: [
        line(text("logout", "dim")),
        line(text("Connection to portfolio closed.", "error")),
        line(text("")),
        line(text("Just kidding. There is no exit here. Try ", "dim"), command("cd ..", "cd .."), text(" instead.", "dim")),
      ],
    };
  },
};

// VI: Danh sách tên lệnh dùng cho gợi ý và hoàn thành bằng Tab. | EN: Command names used for hints and tab completion.
export const COMMAND_NAMES = Object.keys(COMMANDS);

// VI: Chạy một chuỗi lệnh và trả về kết quả cho bộ xử lý trạng thái. | EN: Run a command string and return the result for the state reducer.
export function runCommand(raw, context) {
  // VI: Tách chuỗi thành tên lệnh và các tham số. | EN: Split the string into the command name and its arguments.
  const [name, ...args] = raw.trim().split(/\s+/);
  // VI: Tra bảng lệnh, không phân biệt hoa thường. | EN: Look the command up, ignoring case.
  const handler = COMMANDS[name.toLowerCase()];
  // VI: Báo lỗi và gợi ý trợ giúp khi lệnh không tồn tại. | EN: Report an error and suggest help when the command is unknown.
  if (!handler) {
    // VI: Trả về thông điệp giống bash kèm liên kết help. | EN: Return a bash-style message with a help link.
    return { lines: [line(text(`bash: ${name}: command not found`, "error"), text("  run "), command("help", "help"))] };
  }
  // VI: Gọi hàm xử lý với tham số và bối cảnh. | EN: Call the handler with the arguments and context.
  return handler(args, context);
}

// VI: Hoàn thành lệnh hoặc đường dẫn khi người dùng nhấn Tab. | EN: Complete a command or path when the user presses Tab.
export function completeInput(input, cwd) {
  // VI: Tách theo dấu cách để lấy phần đang gõ dở. | EN: Split on spaces to isolate the fragment being typed.
  const parts = input.split(" ");
  // VI: Phần cuối cùng là phần cần hoàn thành. | EN: The last piece is the one to complete.
  const last = parts[parts.length - 1] ?? "";
  // VI: Khi chỉ có một từ thì hoàn thành tên lệnh. | EN: With a single word, complete the command name.
  if (parts.length === 1) {
    // VI: Tìm các lệnh bắt đầu bằng phần đã gõ. | EN: Find commands starting with the typed fragment.
    const matches = COMMAND_NAMES.filter((name) => name.startsWith(last));
    // VI: Chỉ điền khi có đúng một khả năng. | EN: Fill in only when exactly one candidate matches.
    return matches.length === 1 ? matches[0] : input;
  }
  // VI: Tìm dấu gạch chéo cuối cùng để tách thư mục và tên. | EN: Find the last slash to separate the directory from the name.
  const slash = last.lastIndexOf("/");
  // VI: Phần thư mục đã gõ, giữ cả dấu gạch chéo. | EN: The typed directory part, keeping the trailing slash.
  const dirPart = slash >= 0 ? last.slice(0, slash + 1) : "";
  // VI: Phần tên tệp đang gõ dở. | EN: The partial entry name.
  const base = last.slice(slash + 1);
  // VI: Quy đổi thư mục chứa phần đang gõ. | EN: Resolve the directory that contains the fragment.
  const dirPath = resolvePath(cwd, dirPart || ".");
  // VI: Lọc các mục con khớp phần đã gõ. | EN: Filter child entries matching the typed fragment.
  const matches = listChildren(dirPath).filter((child) => child.label.startsWith(base));
  // VI: Không đủ điều kiện thì giữ nguyên chuỗi. | EN: Keep the string unchanged when completion is not possible.
  if (matches.length !== 1) return input;
  // VI: Ghép phần hoàn thành, thêm dấu chéo cho thư mục. | EN: Build the completed fragment, adding a slash for directories.
  const completed = `${dirPart}${matches[0].label}${matches[0].kind === "dir" ? "/" : ""}`;
  // VI: Ghép lại toàn bộ chuỗi lệnh. | EN: Rebuild the whole command string.
  return [...parts.slice(0, -1), completed].join(" ");
}

// VI: Đánh dấu module chạy phía trình duyệt vì hook dùng vòng đời React. | EN: Mark the module as client-side because the hook uses the React lifecycle.
"use client";

// VI: Nhập các móc React cần dùng. | EN: Import the React hooks needed here.
import { useEffect, useReducer } from "react";
// VI: Nhập khung dữ liệu chia sẻ với bộ vẽ canvas. | EN: Import the data frame shared with the canvas painter.
import { getTerminalFrame, setTerminalFrame } from "@/lib/three/crt/terminal-frame";
// VI: Nhập bảng lệnh và hàm hoàn thành bằng Tab. | EN: Import the command table and tab completion helper.
import { completeInput, runCommand } from "./commands.js";
// VI: Nhập các hàm truy vấn thư mục và tạo chuỗi nhắc lệnh. | EN: Import directory lookups and prompt formatting.
import { HOME_PATH, promptFor } from "./file-system.js";
// VI: Nhập danh tính hiển thị trong lời chào và thanh trạng thái. | EN: Import the identity shown in the welcome and the status bar.
import { DISPLAY_NAME, HOST_NAME, HOST_LABEL, USER_NAME } from "./identity.js";
// VI: Nhập các hàm dựng dòng và đoạn chữ. | EN: Import the line and segment builders.
import { line, text } from "./lines.js";

// VI: Số dòng tối đa giữ trong bộ nhớ để tránh phình vô hạn. | EN: Maximum scrollback kept in memory to avoid unbounded growth.
const MAX_LINES = 400;

// VI: Số lệnh tối đa giữ trong lịch sử. | EN: Maximum number of commands kept in history.
const MAX_HISTORY = 100;

// VI: Đoạn khởi động kiểu Linux in ra khi mở terminal. | EN: A Linux-style boot sequence printed when the terminal opens.
const BOOT = [
  // VI: Dòng phiên bản nhân. | EN: Kernel version line.
  line(text("[    0.000000] ", "dim"), text(`Linux version 6.12.4-portfolio (${USER_NAME}@${HOST_NAME}) (gcc 14.2.0)`)),
  // VI: Dòng khởi tạo ACPI. | EN: ACPI init line.
  line(text("[    0.114036] ", "dim"), text("ACPI: Core revision 20240813")),
  // VI: Dòng phát hiện ổ đĩa. | EN: Storage controller line.
  line(text("[    0.298114] ", "dim"), text("pci 0000:00:1f.2: [8086:2829] type 00 class 0x010601")),
  // VI: Dòng phát hiện thiết bị USB. | EN: USB device line.
  line(text("[    0.431922] ", "dim"), text("usb 1-1: new high-speed USB device number 2 using ehci-pci")),
  // VI: Dòng gắn hệ thống tệp. | EN: File system mount line.
  line(text("[    0.612408] ", "dim"), text("EXT4-fs (sda1): mounted filesystem with ordered data mode")),
  // VI: Dòng systemd đạt mục tiêu cơ bản. | EN: systemd basic target line.
  line(text("[    0.744551] ", "dim"), text("systemd[1]: Reached target Basic System.")),
  // VI: Dòng dịch vụ terminal khởi động. | EN: Terminal service start line.
  line(text("[    0.901773] ", "dim"), text("systemd[1]: Started Portfolio Terminal Service.")),
  // VI: Dòng thông báo ống phóng đã ổn định. | EN: Phosphor warm-up line.
  line(text("[    1.044902] ", "dim"), text("crt0: phosphor warmed, geometry locked, curvature 0.13/0.18")),
  // VI: Dòng trống tách phần khởi động khỏi lời chào. | EN: Blank row separating boot from the welcome.
  line(text("")),
  // VI: Lời chào của hệ điều hành. | EN: Operating system welcome.
  line(text(`Welcome to ${DISPLAY_NAME}'s portfolio (tty1)`, "bright")),
  // VI: Thông tin lần đăng nhập trước, cố định để tránh lệch thuỷ hợp. | EN: Last login info, fixed to avoid hydration mismatch.
  line(text("Last login: Tue Dec 01 14:44:00 2026 from 127.0.0.1", "dim")),
  // VI: Dòng trống. | EN: Blank row.
  line(text("")),
  // VI: Gợi ý lệnh đầu tiên. | EN: First command hint.
  line(text("Type ", "dim"), text("help", "bright"), text(" for the command list, or ", "dim"), text("ls", "bright"), text(" to look around.", "dim")),
];

// VI: Trạng thái ban đầu của shell. | EN: Initial shell state.
function createInitialState() {
  // VI: Bắt đầu ở thư mục gốc với đoạn khởi động đã in. | EN: Start at home with the boot output already printed.
  return {
    // VI: Các dòng đang hiển thị. | EN: Lines currently on screen.
    lines: BOOT,
    // VI: Thư mục làm việc hiện tại. | EN: Current working directory.
    cwd: HOME_PATH,
    // VI: Nội dung đang gõ. | EN: In-progress input.
    input: "",
    // VI: Các lệnh đã chạy. | EN: Commands already run.
    history: [],
    // VI: Vị trí đang duyệt trong lịch sử, -1 là dòng mới. | EN: Position while browsing history, -1 meaning a fresh line.
    historyIndex: -1,
  };
}

// VI: Nối thêm dòng và cắt bớt phần cũ để giữ bộ nhớ ổn định. | EN: Append rows and trim the oldest to keep memory stable.
function appendLines(current, extra) {
  // VI: Ghép rồi giữ lại phần đuôi. | EN: Concatenate then keep only the tail.
  return [...current, ...extra].slice(-MAX_LINES);
}

// VI: Bộ xử lý trạng thái của shell, thuần và dễ kiểm thử. | EN: The shell state reducer, pure and easy to test.
function reducer(state, action) {
  // VI: Rẽ nhánh theo loại hành động. | EN: Branch on the action type.
  switch (action.type) {
    // VI: Cập nhật nội dung đang gõ. | EN: Update the in-progress input.
    case "input": {
      // VI: Gán chuỗi mới và thoát khỏi chế độ duyệt lịch sử. | EN: Assign the new string and leave history browsing mode.
      return { ...state, input: action.value, historyIndex: -1 };
    }
    // VI: Gửi lệnh hiện tại để chạy. | EN: Submit the current command for execution.
    case "submit": {
      // VI: Lấy nội dung cần chạy, ưu tiên nội dung do liên kết truyền vào. | EN: Take the text to run, preferring a value passed by a link.
      const raw = action.input ?? state.input;
      // VI: Tạo dòng lặp lại lệnh kèm chuỗi nhắc. | EN: Build the echoed command row with the prompt.
      const echo = line(text(promptFor(state.cwd), "prompt"), text(raw, "bright"));
      // VI: Bỏ khoảng trắng thừa để kiểm tra rỗng. | EN: Trim to detect an empty submission.
      const trimmed = raw.trim();
      // VI: Lệnh rỗng chỉ in lại dấu nhắc. | EN: An empty command only echoes the prompt.
      if (!trimmed) return { ...state, lines: appendLines(state.lines, [echo]), input: "", historyIndex: -1 };
      // VI: Chạy lệnh với thư mục và lịch sử hiện tại. | EN: Run the command with the current directory and history.
      const result = runCommand(trimmed, { cwd: state.cwd, history: state.history });
      // VI: Trả về trạng thái mới sau khi chạy. | EN: Return the new state after execution.
      return {
        ...state,
        // VI: Đổi thư mục nếu lệnh cd thành công. | EN: Switch directory when cd succeeded.
        cwd: result.cwd ?? state.cwd,
        // VI: Lệnh clear xoá sạch, còn lại thì nối thêm kết quả. | EN: Clear wipes everything, otherwise append the output.
        lines: result.clear ? [] : appendLines(state.lines, [echo, ...result.lines]),
        // VI: Xoá nội dung đang gõ. | EN: Reset the in-progress input.
        input: "",
        // VI: Ghi lệnh vào lịch sử và giữ giới hạn. | EN: Record the command in history, keeping the cap.
        history: [...state.history, trimmed].slice(-MAX_HISTORY),
        // VI: Quay về dòng mới. | EN: Return to a fresh line.
        historyIndex: -1,
      };
    }
    // VI: Duyệt lên lệnh cũ hơn. | EN: Browse towards older commands.
    case "history-prev": {
      // VI: Không có lịch sử thì giữ nguyên. | EN: Keep the state when history is empty.
      if (!state.history.length) return state;
      // VI: Tăng vị trí nhưng không vượt quá lệnh cũ nhất. | EN: Increase the position without passing the oldest command.
      const index = Math.min(state.historyIndex + 1, state.history.length - 1);
      // VI: Điền lệnh tương ứng vào dòng nhập. | EN: Fill the matching command into the input.
      return { ...state, historyIndex: index, input: state.history[state.history.length - 1 - index] };
    }
    // VI: Duyệt xuống lệnh mới hơn. | EN: Browse towards newer commands.
    case "history-next": {
      // VI: Đang ở dòng mới thì không làm gì. | EN: Do nothing when already on a fresh line.
      if (state.historyIndex <= 0) return { ...state, historyIndex: -1, input: "" };
      // VI: Giảm vị trí một bậc. | EN: Decrease the position by one.
      const index = state.historyIndex - 1;
      // VI: Điền lệnh tương ứng. | EN: Fill the matching command.
      return { ...state, historyIndex: index, input: state.history[state.history.length - 1 - index] };
    }
    // VI: Hoàn thành lệnh hoặc đường dẫn bằng Tab. | EN: Complete a command or path with Tab.
    case "complete": {
      // VI: Tính chuỗi hoàn thành và giữ nguyên nếu không đủ điều kiện. | EN: Compute the completed string, unchanged when ambiguous.
      return { ...state, input: completeInput(state.input, state.cwd) };
    }
    // VI: Huỷ dòng đang gõ bằng Ctrl+C. | EN: Cancel the current line with Ctrl+C.
    case "cancel": {
      // VI: In dấu huỷ rồi xoá nội dung. | EN: Print the cancel marker then clear the input.
      return {
        ...state,
        lines: appendLines(state.lines, [line(text(promptFor(state.cwd), "prompt"), text(`${state.input}^C`, "dim"))]),
        input: "",
        historyIndex: -1,
      };
    }
    // VI: Xoá màn hình nhưng giữ dòng đang gõ. | EN: Clear the screen while keeping the current input.
    case "clear": {
      // VI: Chỉ đặt lại danh sách dòng. | EN: Only reset the line list.
      return { ...state, lines: [] };
    }
    // VI: Trả về nguyên trạng với hành động lạ. | EN: Return the state unchanged for unknown actions.
    default:
      return state;
  }
}

// VI: Hook quản lý toàn bộ trạng thái shell và đồng bộ sang bộ vẽ canvas. | EN: Hook that owns the shell state and syncs it to the canvas painter.
export function useTerminal() {
  // VI: Khởi tạo bộ xử lý trạng thái. | EN: Initialize the state reducer.
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  // VI: Tạo chuỗi nhắc lệnh theo thư mục hiện tại. | EN: Build the prompt string for the current directory.
  const prompt = promptFor(state.cwd);

  // VI: Đồng bộ nội dung sang khung dùng chung mỗi khi trạng thái đổi. | EN: Sync the content into the shared frame whenever state changes.
  useEffect(() => {
    // VI: Lấy khung dùng chung. | EN: Read the shared frame.
    const frame = getTerminalFrame();
    // VI: Cho bộ vẽ biết cách chạy lệnh khi người dùng bấm liên kết. | EN: Give the painter a way to run commands when a link is clicked.
    frame.onCommand = (value) => dispatch({ type: "submit", input: value });
    // VI: Cập nhật dòng, chuỗi nhắc và nội dung đang gõ. | EN: Update the rows, prompt, and in-progress input.
    setTerminalFrame({ lines: state.lines, prompt, input: state.input });
    // VI: Cập nhật nhãn người dùng và máy cho thanh trạng thái. | EN: Update the user and host label for the status bar.
    frame.status = `${HOST_LABEL}  ·  tty1`;
    // VI: Mọi thay đổi đưa màn hình về cuối. | EN: Any change returns the view to the tail.
    frame.scroll = 0;
  }, [state.lines, state.input, prompt]);

  // VI: Trả về dữ liệu và hàm điều khiển cho component. | EN: Return the data and dispatch function to the component.
  return { lines: state.lines, cwd: state.cwd, input: state.input, history: state.history, prompt, dispatch };
}

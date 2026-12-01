// VI: Đánh dấu đây là client component vì toàn bộ shell chạy trong trình duyệt. | EN: Mark this as a client component because the whole shell runs in the browser.
"use client";

// VI: Nhập các móc React cần dùng. | EN: Import the React hooks needed here.
import { useCallback, useRef } from "react";
// VI: Nhập khung canvas CRT phủ toàn màn hình. | EN: Import the full-screen CRT canvas frame.
import { CrtScene } from "@/components/three/crt-scene";
// VI: Nhập hook phát hiện thiết lập giảm chuyển động. | EN: Import the reduced-motion hook.
import { useReducedMotion } from "@/hooks/use-reduced-motion";
// VI: Nhập hook kiểm tra trình duyệt có WebGL. | EN: Import the WebGL capability hook.
import { useWebglSupport } from "@/hooks/use-webgl-support";
// VI: Nhập khung dữ liệu để báo trạng thái focus cho bộ vẽ. | EN: Import the data frame so focus state reaches the painter.
import { getTerminalFrame } from "@/lib/three/crt/terminal-frame";
// VI: Nhập hàm chuyển dòng thành chuỗi thuần cho phần ẩn. | EN: Import the row-to-text helper for the hidden mirror.
import { lineToText } from "./lines";
// VI: Nhập hook quản lý trạng thái shell. | EN: Import the shell state hook.
import { useTerminal } from "./use-terminal";
// VI: Nhập CSS của trang terminal. | EN: Import the terminal page styles.
import "@/styles/terminal.css";

// VI: Chọn lớp màu theo tông của đoạn chữ trong bản dự phòng. | EN: Map a segment tone to a colour class in the fallback view.
const TONE_CLASS = {
  // VI: Chữ thường. | EN: Regular text.
  text: "terminal-tone-text",
  // VI: Chữ mờ. | EN: Dim text.
  dim: "terminal-tone-dim",
  // VI: Chữ sáng. | EN: Bright text.
  bright: "terminal-tone-bright",
  // VI: Chữ liên kết. | EN: Link text.
  link: "terminal-tone-link",
  // VI: Chữ báo lỗi. | EN: Error text.
  error: "terminal-tone-error",
  // VI: Chữ nhắc lệnh. | EN: Prompt text.
  prompt: "terminal-tone-prompt",
};

// VI: Bản terminal dạng DOM dùng khi không có WebGL hoặc người dùng giảm chuyển động. | EN: DOM terminal used when WebGL is missing or the user prefers reduced motion.
function TerminalLog({ lines, onLink }) {
  // VI: Trả về danh sách dòng, liên kết là nút bấm thật để dùng được bàn phím. | EN: Return the rows, with links as real buttons so the keyboard can reach them.
  return (
    // VI: Vùng log cuộn được và có nhãn cho trình đọc màn hình. | EN: Scrollable log region labelled for screen readers.
    <div className="terminal-log" role="log" aria-label="Terminal output">
      {/* VI: Vẽ từng dòng một. | EN: Render one row at a time. */}
      {lines.map((line, lineIndex) => (
        // VI: Mỗi dòng là một khối giữ khoảng trắng như terminal. | EN: Each row is a block that preserves whitespace like a terminal.
        <p className="terminal-line" key={lineIndex}>
          {/* VI: Duyệt các đoạn trong dòng. | EN: Walk through the segments of the row. */}
          {line.segments.map((segment, segmentIndex) =>
            // VI: Đoạn có liên kết thì render thành nút để bấm và tab được. | EN: Segments with links become buttons that can be clicked and tabbed to.
            segment.link ? (
              <button
                // VI: Khoá ổn định theo vị trí đoạn. | EN: Stable key from the segment position.
                key={segmentIndex}
                // VI: Kiểu chữ liên kết. | EN: Link text styling.
                className="terminal-link terminal-tone-link"
                // VI: Nút không gửi form. | EN: The button does not submit the form.
                type="button"
                // VI: Chuyển liên kết cho hàm xử lý chung. | EN: Forward the link to the shared handler.
                onClick={() => onLink(segment.link)}
              >
                {/* VI: Nội dung liên kết. | EN: Link label. */}
                {segment.text}
              </button>
            ) : (
              // VI: Đoạn thường chỉ là chữ có màu theo tông. | EN: A plain segment is text coloured by its tone.
              <span key={segmentIndex} className={TONE_CLASS[segment.tone] ?? TONE_CLASS.text}>
                {/* VI: Nội dung đoạn. | EN: Segment text. */}
                {segment.text}
              </span>
            ),
          )}
          {/* VI: Dòng trống vẫn cần một khoảng trắng để giữ chiều cao. | EN: A blank row still needs a space to keep its height. */}
          {line.segments.every((segment) => segment.text === "") ? " " : null}
        </p>
      ))}
    </div>
  );
}

// VI: Trang terminal tương tác, thay thế nội dung mặc định của create-next-app. | EN: The interactive terminal page that replaces the default create-next-app content.
export function Terminal() {
  // VI: Đọc trạng thái shell và hàm điều khiển. | EN: Read the shell state and dispatch function.
  const { lines, input, prompt, dispatch } = useTerminal();
  // VI: Đọc thiết lập giảm chuyển động. | EN: Read the reduced-motion setting.
  const reducedMotion = useReducedMotion();
  // VI: Đọc khả năng WebGL của trình duyệt. | EN: Read the browser's WebGL capability.
  const hasWebgl = useWebglSupport();
  // VI: Tham chiếu tới ô nhập ẩn để điều khiển focus. | EN: Reference to the hidden input so focus can be controlled.
  const inputRef = useRef(null);
  // VI: Chỉ dùng canvas khi có WebGL và không bị yêu cầu giảm chuyển động. | EN: Use the canvas only when WebGL exists and reduced motion is not requested.
  const active = hasWebgl && !reducedMotion;

  // VI: Đưa focus vào ô nhập để mở bàn phím hoặc nhận phím. | EN: Move focus into the input to open the keyboard or receive keys.
  const focusInput = useCallback(() => {
    // VI: Focus không cuộn trang để giữ nguyên bố cục. | EN: Focus without scrolling so the layout stays put.
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  // VI: Xử lý một liên kết được bấm trên canvas hoặc trong bản DOM. | EN: Handle a link clicked on the canvas or in the DOM view.
  const handleLink = useCallback(
    (link) => {
      // VI: Liên kết lệnh thì chạy như vừa gõ. | EN: A command link runs as if it had been typed.
      if (link.run) dispatch({ type: "submit", input: link.run });
      // VI: Địa chỉ email thì mở ứng dụng thư. | EN: An email address opens the mail app.
      else if (link.href?.startsWith("mailto:")) window.location.href = link.href;
      // VI: Địa chỉ web thì mở tab mới an toàn. | EN: A web address opens in a new tab safely.
      else if (link.href) window.open(link.href, "_blank", "noopener,noreferrer");
      // VI: Giữ focus để gõ tiếp ngay. | EN: Keep focus so typing can continue immediately.
      focusInput();
    },
    [dispatch, focusInput],
  );

  // VI: Xử lý phím tắt của terminal. | EN: Handle the terminal keyboard shortcuts.
  const handleKeyDown = (event) => {
    // VI: Bỏ qua khi bộ gõ tiếng Việt đang ghép ký tự. | EN: Skip while an input method editor is composing characters.
    if (event.nativeEvent.isComposing) return;
    // VI: Gửi lệnh khi nhấn Enter. | EN: Submit the command on Enter.
    if (event.key === "Enter") {
      // VI: Chặn hành vi mặc định của form. | EN: Block the form's default behaviour.
      event.preventDefault();
      // VI: Gửi nội dung hiện tại. | EN: Submit the current input.
      dispatch({ type: "submit" });
      // VI: Kết thúc xử lý. | EN: Finish handling.
      return;
    }
    // VI: Duyệt lịch sử lên bằng mũi tên lên. | EN: Browse history upwards with the up arrow.
    if (event.key === "ArrowUp") {
      // VI: Chặn con trỏ nhảy về đầu dòng. | EN: Stop the caret from jumping to the start.
      event.preventDefault();
      // VI: Lấy lệnh cũ hơn. | EN: Fetch the older command.
      dispatch({ type: "history-prev" });
      // VI: Kết thúc xử lý. | EN: Finish handling.
      return;
    }
    // VI: Duyệt lịch sử xuống bằng mũi tên xuống. | EN: Browse history downwards with the down arrow.
    if (event.key === "ArrowDown") {
      // VI: Chặn con trỏ nhảy về cuối dòng. | EN: Stop the caret from jumping to the end.
      event.preventDefault();
      // VI: Lấy lệnh mới hơn. | EN: Fetch the newer command.
      dispatch({ type: "history-next" });
      // VI: Kết thúc xử lý. | EN: Finish handling.
      return;
    }
    // VI: Hoàn thành lệnh hoặc đường dẫn bằng Tab. | EN: Complete a command or path with Tab.
    if (event.key === "Tab") {
      // VI: Chặn việc chuyển focus khỏi terminal. | EN: Stop focus from leaving the terminal.
      event.preventDefault();
      // VI: Yêu cầu hoàn thành phần đang gõ. | EN: Ask for completion of the current fragment.
      dispatch({ type: "complete" });
      // VI: Kết thúc xử lý. | EN: Finish handling.
      return;
    }
    // VI: Xoá màn hình bằng Ctrl+L hoặc Cmd+L. | EN: Clear the screen with Ctrl+L or Cmd+L.
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
      // VI: Chặn phím tắt của trình duyệt. | EN: Block the browser shortcut.
      event.preventDefault();
      // VI: Xoá các dòng đang hiển thị. | EN: Wipe the visible rows.
      dispatch({ type: "clear" });
      // VI: Kết thúc xử lý. | EN: Finish handling.
      return;
    }
    // VI: Huỷ dòng đang gõ bằng Ctrl+C. | EN: Cancel the current line with Ctrl+C.
    if (event.ctrlKey && event.key.toLowerCase() === "c") {
      // VI: Chỉ chặn khi không có vùng chọn để vẫn sao chép được. | EN: Only intercept when nothing is selected so copying still works.
      if (window.getSelection()?.toString() === "") {
        // VI: Chặn hành vi mặc định. | EN: Block the default behaviour.
        event.preventDefault();
        // VI: In dấu huỷ và xoá dòng. | EN: Print the cancel marker and clear the line.
        dispatch({ type: "cancel" });
      }
    }
  };

  // VI: Chuyển toàn bộ lịch sử thành chuỗi thuần cho phần ẩn. | EN: Turn the whole scrollback into plain text for the hidden mirror.
  const mirrorText = lines.map(lineToText).join("\n");
  // VI: Nội dung thông báo cho trình đọc màn hình sau mỗi lệnh. | EN: Announcement content for screen readers after each command.
  const announcement = lines.slice(-4).map(lineToText).join(" ");

  // VI: Trả về trang terminal hoàn chỉnh. | EN: Return the complete terminal page.
  return (
    // VI: Trang chiếm toàn bộ chiều cao khả dụng và không cuộn ngoài. | EN: The page fills the available height and never scrolls outside.
    <main className="terminal-page">
      {/* VI: Tiêu đề chính ẩn với mắt thường nhưng có cho trình đọc màn hình. | EN: Main heading hidden visually but available to screen readers. */}
      <h1 className="sr-only">Doan Minh — portfolio terminal</h1>

      {/* VI: Có WebGL thì vẽ lên canvas, không thì dùng bản DOM. | EN: With WebGL paint on canvas, otherwise use the DOM view. */}
      {active ? (
        // VI: Khung canvas nhận chuột và chuyển liên kết về hàm xử lý. | EN: The canvas frame handles the pointer and forwards links to the handler.
        <CrtScene onActivate={focusInput} onLink={handleLink} />
      ) : (
        // VI: Bản DOM đầy đủ, vẫn bấm được liên kết. | EN: The full DOM view, with links still clickable.
        <TerminalLog lines={lines} onLink={handleLink} />
      )}

      {/* VI: Bản chữ thuần ẩn dành cho trình đọc màn hình khi dùng canvas. | EN: Hidden plain-text mirror for screen readers while the canvas is active. */}
      {active ? (
        // VI: Chỉ hiển thị với công nghệ hỗ trợ. | EN: Only exposed to assistive technology.
        <pre className="sr-only" aria-label="Terminal transcript">
          {mirrorText}
        </pre>
      ) : null}

      {/* VI: Form nhập lệnh, ẩn khi chạy canvas và hiện khi dùng bản DOM. | EN: The command form, hidden while the canvas runs and visible in the DOM view. */}
      <form
        // VI: Đổi kiểu hiển thị theo chế độ đang chạy. | EN: Switch presentation based on the active mode.
        className={active ? "terminal-form terminal-form--hidden" : "terminal-form terminal-form--visible"}
        // VI: Chặn tải lại trang khi gửi form. | EN: Stop the form from reloading the page.
        onSubmit={(event) => {
          // VI: Chặn hành vi mặc định của trình duyệt. | EN: Block the browser's default behaviour.
          event.preventDefault();
          // VI: Gửi lệnh hiện tại vào bộ xử lý. | EN: Send the current command to the reducer.
          dispatch({ type: "submit" });
          // VI: Giữ focus sau khi gửi. | EN: Keep focus after submitting.
          focusInput();
        }}
      >
        {/* VI: Nhãn ẩn cho ô nhập. | EN: Hidden label for the input. */}
        <label className="sr-only" htmlFor="terminal-input">
          Terminal command input
        </label>
        {/* VI: Chuỗi nhắc lệnh hiển thị trước ô nhập ở bản DOM. | EN: Prompt shown before the input in the DOM view. */}
        <span className="terminal-prompt" aria-hidden="true">
          {prompt}
        </span>
        {/* VI: Ô nhập thật, nhận cả bàn phím vật lý lẫn bàn phím ảo. | EN: The real input, accepting both hardware and virtual keyboards. */}
        <input
          // VI: Định danh để nhãn trỏ tới. | EN: Id the label points at.
          id="terminal-input"
          // VI: Tham chiếu để điều khiển focus. | EN: Ref used to control focus.
          ref={inputRef}
          // VI: Kiểu chữ của terminal. | EN: Terminal input styling.
          className="terminal-input"
          // VI: Giá trị do React kiểm soát. | EN: React-controlled value.
          value={input}
          // VI: Cập nhật trạng thái mỗi khi gõ. | EN: Update state on every keystroke.
          onChange={(event) => dispatch({ type: "input", value: event.target.value })}
          // VI: Gắn phím tắt. | EN: Attach the keyboard shortcuts.
          onKeyDown={handleKeyDown}
          // VI: Báo cho bộ vẽ biết terminal đang có focus. | EN: Tell the painter the terminal has focus.
          onFocus={() => {
            // VI: Bật cờ focus. | EN: Raise the focus flag.
            getTerminalFrame().focused = true;
          }}
          // VI: Báo cho bộ vẽ biết terminal mất focus. | EN: Tell the painter the terminal lost focus.
          onBlur={() => {
            // VI: Hạ cờ focus. | EN: Lower the focus flag.
            getTerminalFrame().focused = false;
          }}
          // VI: Tắt gợi ý tự động của trình duyệt. | EN: Disable browser autofill.
          autoComplete="off"
          // VI: Tắt viết hoa tự động trên mobile. | EN: Disable auto-capitalisation on mobile.
          autoCapitalize="off"
          // VI: Tắt tự sửa lỗi chính tả. | EN: Disable autocorrect.
          autoCorrect="off"
          // VI: Tắt kiểm tra chính tả. | EN: Disable spell checking.
          spellCheck={false}
          // VI: Nút gửi trên bàn phím ảo. | EN: The virtual keyboard's send key.
          enterKeyHint="send"
          // VI: Mô tả phím tắt cho công nghệ hỗ trợ. | EN: Describe the shortcuts for assistive technology.
          aria-describedby="terminal-hint"
        />
      </form>

      {/* VI: Hướng dẫn ẩn cho trình đọc màn hình. | EN: Hidden instructions for screen readers. */}
      <p id="terminal-hint" className="sr-only">
        Type a command and press Enter. Use the up and down arrows for history, Tab to complete a path, and Ctrl plus L to clear the screen.
      </p>

      {/* VI: Vùng thông báo trực tiếp để trình đọc màn hình đọc kết quả mới. | EN: Live region so screen readers announce new output. */}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </main>
  );
}

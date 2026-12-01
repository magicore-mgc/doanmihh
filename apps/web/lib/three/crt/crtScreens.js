// VI: Nhập khung dữ liệu dùng chung để bộ vẽ đọc nội dung terminal. | EN: Import the shared data frame so the painter can read terminal content.
import { getTerminalFrame } from "./terminal-frame.js";

// VI: Khai báo font mono dùng cho toàn bộ nội dung terminal. | EN: Declare the mono font used for all terminal content.
const MONO_FAMILY = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';

// VI: Bảng màu cho từng loại đoạn văn bản trên nền xanh broadcast. | EN: Palette for each kind of text segment on the broadcast blue background.
const COLORS = {
  // VI: Chữ thường. | EN: Regular text.
  text: { fill: "#e2e7ff", glow: "rgba(198,214,255,0.50)" },
  // VI: Chữ mờ dùng cho nhãn phụ. | EN: Dim text used for secondary labels.
  dim: { fill: "#a6b2ef", glow: "rgba(166,178,239,0.35)" },
  // VI: Chữ sáng dùng cho tiêu đề. | EN: Bright text used for headings.
  bright: { fill: "#ffffff", glow: "rgba(255,255,255,0.55)" },
  // VI: Chữ liên kết có thể bấm. | EN: Clickable link text.
  link: { fill: "#9fe8ff", glow: "rgba(120,225,255,0.65)" },
  // VI: Chữ báo lỗi. | EN: Error text.
  error: { fill: "#ffc9d2", glow: "rgba(255,140,160,0.50)" },
  // VI: Chữ nhắc lệnh. | EN: Prompt text.
  prompt: { fill: "#bcc8ff", glow: "rgba(160,180,255,0.40)" },
};

// VI: Kiểu dáng blue-screen, giữ nguyên thông số gốc của ThreeUI. | EN: Blue-screen style, keeping ThreeUI's original parameters.
const BLUE_SCREEN = {
  // VI: Độ cong màn hình theo hai trục. | EN: Screen curvature on both axes.
  curve: [0.13, 0.18],
  // VI: Mật độ vạch quét theo chiều cao. | EN: Scanline density along the height.
  scanDensity: 0.46,
  // VI: Độ đậm của vạch quét. | EN: Scanline depth.
  scanDepth: 0.34,
  // VI: Kích thước ba màu trên mỗi điểm ảnh. | EN: Triad size in CSS pixels.
  triadCss: 3,
  // VI: Cường độ lưới màu. | EN: Colour grille strength.
  grille: 0.3,
  // VI: Độ tách màu kiểu ống phóng. | EN: Chromatic split strength.
  chroma: 1.9,
  // VI: Độ sáng của dải sáng cuộn. | EN: Brightness of the rolling bar.
  bar: 0.055,
  // VI: Độ nhấp nháy. | EN: Flicker amount.
  flicker: 0.042,
  // VI: Lượng hạt nhiễu tĩnh. | EN: Static grain amount.
  grain: 0.038,
  // VI: Lượng nhiễu tín hiệu vận chuyển. | EN: Transport noise amount.
  noise: 1,
  // VI: Độ tối bốn góc màn hình. | EN: Vignette darkness.
  vignette: 0.6,
  // VI: Chế độ đơn sắc, 0 là giữ màu. | EN: Monochrome mode, 0 keeps colour.
  mono: 0,
  // VI: Độ khuếch đại sáng. | EN: Brightness gain.
  gain: 1.22,
  // VI: Quầng sáng phosphor. | EN: Phosphor halo.
  halo: 0.16,
  // VI: Màu ánh phản chiếu trên mặt kính. | EN: Sheen colour on the glass.
  sheen: [0.62, 0.76, 1],
  // VI: Màu phòng phía sau màn hình. | EN: Room colour behind the screen.
  room: [0.014, 0.02, 0.046],
  // VI: Màu nền dự phòng của khung. | EN: Fallback background colour of the frame.
  background: "#050a24",
  // VI: Cách lấy mẫu texture, làm mượt để chữ dễ đọc. | EN: Texture sampling mode, smoothed so text stays readable.
  filtering: "linear",
  // VI: Giới hạn chiều rộng canvas văn bản bằng đúng mức tối đa của bộ dựng để chữ không bị phóng. | EN: Cap the text canvas at the renderer's maximum so glyphs are never upscaled.
  surface: { mode: "cap", width: 1920 },
  // VI: Vẽ lại nội dung mỗi 32 mili giây để con trỏ nhấp nháy và phản hồi khi gõ. | EN: Repaint content every 32 milliseconds so the caret blinks and typing feels immediate.
  redrawMs: 32,
};

// VI: Bảng kiểu dáng theo tên biến thể mà bộ dựng đọc khi khởi tạo. | EN: Style table by variant name, read by the renderer at creation.
export const CRT_STYLES = {
  // VI: Bộ dựng luôn khởi tạo với biến thể terminal nên khoá này phải tồn tại. | EN: The renderer always boots with the terminal variant, so this key must exist.
  terminal: BLUE_SCREEN,
  // VI: Biến thể màn hình xanh dùng cho terminal tương tác. | EN: Blue-screen variant used for the interactive terminal.
  "blue-screen": BLUE_SCREEN,
};

// VI: Tính hệ số bố cục theo kích thước canvas văn bản. | EN: Compute the layout metrics from the text canvas size.
function measure(width, height) {
  // VI: Lề ngang để chữ không dính sát mép cong. | EN: Horizontal padding so text clears the curved edges.
  const padX = Math.round(width * 0.058);
  // VI: Lề dọc tương ứng. | EN: Matching vertical padding.
  const padY = Math.round(height * 0.055);
  // VI: Cỡ chữ co giãn theo bề ngang nhưng giữ trong khoảng đọc được. | EN: Font size follows the width but stays within a readable range.
  const size = Math.max(12, Math.min(28, width * 0.016));
  // VI: Khoảng cách dòng theo cỡ chữ. | EN: Line height derived from the font size.
  const lineHeight = size * 1.52;
  // VI: Số dòng vừa trong khung. | EN: Number of lines that fit in the frame.
  const rows = Math.max(4, Math.floor((height - padY * 2) / lineHeight));
  // VI: Trả về toàn bộ số đo cần dùng. | EN: Return every metric the painter needs.
  return { padX, padY, size, lineHeight, rows, maxWidth: width - padX * 2 };
}

// VI: Đặt font và màu chữ theo cỡ và tông mong muốn. | EN: Apply the font and colour for the size and tone.
function applyTone(context, size, tone) {
  // VI: Lấy bảng màu của tông, mặc định là chữ thường. | EN: Pick the tone palette, defaulting to regular text.
  const color = COLORS[tone] ?? COLORS.text;
  // VI: Gắn font mono đậm vừa. | EN: Attach the semi-bold mono font.
  context.font = `600 ${size.toFixed(2)}px ${MONO_FAMILY}`;
  // VI: Gắn màu tô. | EN: Set the fill colour.
  context.fillStyle = color.fill;
  // VI: Gắn màu quầng sáng phosphor. | EN: Set the phosphor glow colour.
  context.shadowColor = color.glow;
}

// VI: Ngắt một đoạn văn thành các dòng vừa bề rộng cho trước, giữ nguyên liên kết. | EN: Wrap a paragraph into rows that fit the width while keeping links intact.
function wrapSegments(segments, maxWidth, context, size) {
  // VI: Đặt font một lần để mọi phép đo dùng đúng cỡ chữ. | EN: Set the font once so every measurement uses the right size.
  context.font = `600 ${size.toFixed(2)}px ${MONO_FAMILY}`;
  // VI: Chứa các dòng đã ngắt. | EN: Holds the produced rows.
  const rows = [];
  // VI: Dòng đang xây dựng. | EN: The row currently being built.
  let row = [];
  // VI: Bề rộng tích luỹ của dòng hiện tại. | EN: Accumulated width of the current row.
  let rowWidth = 0;
  // VI: Kết thúc dòng hiện tại và mở dòng mới. | EN: Close the current row and start a new one.
  const breakRow = () => {
    // VI: Chỉ đẩy dòng khi có nội dung. | EN: Only push a row that holds content.
    if (row.length) rows.push(row);
    // VI: Đặt lại dòng và bề rộng. | EN: Reset the row and its width.
    row = [];
    rowWidth = 0;
  };
  // VI: Duyệt từng đoạn của dòng gốc. | EN: Walk through every segment of the source line.
  for (const segment of segments) {
    // VI: Bỏ qua đoạn rỗng. | EN: Skip empty segments.
    if (!segment.text) continue;
    // VI: Tách thành từ kèm khoảng trắng để ngắt đúng ranh giới từ. | EN: Split into words with their trailing spaces so breaks land on word boundaries.
    const tokens = segment.text.match(/\S+\s*|\s+/g) ?? [];
    // VI: Duyệt từng từ. | EN: Walk through each token.
    for (let token of tokens) {
      // VI: Đo bề rộng của từ. | EN: Measure the token width.
      let tokenWidth = context.measureText(token).width;
      // VI: Nếu từ không vừa phần còn lại thì xuống dòng trước khi vẽ. | EN: If the token does not fit the rest of the row, wrap first.
      if (rowWidth > 0 && rowWidth + tokenWidth > maxWidth) breakRow();
      // VI: Bỏ khoảng trắng ở đầu dòng mới. | EN: Drop whitespace at the start of a fresh row.
      if (!row.length && !token.trim()) continue;
      // VI: Cắt nhỏ từ quá dài, ví dụ một địa chỉ URL dài. | EN: Hard-split a token that is longer than a whole row, such as a long URL.
      while (tokenWidth > maxWidth - rowWidth && token.length > 1) {
        // VI: Tìm số ký tự lớn nhất còn vừa. | EN: Find the largest character count that still fits.
        let take = token.length - 1;
        // VI: Giảm dần cho tới khi vừa. | EN: Shrink until it fits.
        while (take > 1 && context.measureText(token.slice(0, take)).width > maxWidth - rowWidth) take -= 1;
        // VI: Đẩy phần vừa được vào dòng hiện tại. | EN: Push the fitting piece into the current row.
        row.push({ text: token.slice(0, take), tone: segment.tone, link: segment.link });
        // VI: Xuống dòng cho phần còn lại. | EN: Wrap for the remaining piece.
        breakRow();
        // VI: Cập nhật phần còn lại và đo lại. | EN: Update the remainder and measure it again.
        token = token.slice(take);
        tokenWidth = context.measureText(token).width;
      }
      // VI: Bỏ phần còn lại nếu chỉ là khoảng trắng đầu dòng. | EN: Drop the remainder when it is only leading whitespace.
      if (!token) continue;
      // VI: Thêm từ vào dòng hiện tại. | EN: Append the token to the current row.
      row.push({ text: token, tone: segment.tone, link: segment.link });
      // VI: Cộng bề rộng vừa thêm. | EN: Add the width just appended.
      rowWidth += tokenWidth;
    }
  }
  // VI: Đẩy dòng cuối cùng. | EN: Push the final row.
  breakRow();
  // VI: Luôn trả về ít nhất một dòng để giữ nhịp bố cục. | EN: Always return at least one row so the layout keeps its rhythm.
  return rows.length ? rows : [[]];
}

// VI: Dựng danh sách dòng hiển thị, dùng bộ nhớ đệm khi nội dung chưa đổi. | EN: Build the display rows, reusing the cache while the content is unchanged.
function buildRows(frame, context, metrics) {
  // VI: Dùng lại bộ nhớ đệm khi cùng nội dung và cùng kích thước canvas. | EN: Reuse the cache when both content and canvas size match.
  if (frame.visualLines === frame.lines && frame.visualWidth === frame.width && frame.visualHeight === frame.height) {
    // VI: Trả về các dòng đã ngắt từ lần trước. | EN: Return the rows wrapped last time.
    return frame.visualRows;
  }
  // VI: Mảng dòng hiển thị mới. | EN: Fresh list of display rows.
  const rows = [];
  // VI: Ngắt từng dòng logic thành các dòng thị giác. | EN: Wrap every logical line into visual rows.
  for (const line of frame.lines) {
    // VI: Nối kết quả vào mảng chung. | EN: Append the result to the shared list.
    rows.push(...wrapSegments(line.segments, metrics.maxWidth, context, metrics.size));
  }
  // VI: Ghi lại bộ nhớ đệm. | EN: Store the cache.
  frame.visualRows = rows;
  frame.visualLines = frame.lines;
  frame.visualWidth = frame.width;
  frame.visualHeight = frame.height;
  // VI: Trả về các dòng vừa dựng. | EN: Return the rows just built.
  return rows;
}

// VI: Vẽ một dòng đã ngắt và ghi lại vùng bấm của liên kết. | EN: Draw one wrapped row and record clickable link boxes.
function drawRow(context, row, x, y, metrics, frame) {
  // VI: Bắt đầu từ lề trái. | EN: Start at the left padding.
  let cursorX = x;
  // VI: Duyệt từng đoạn trong dòng. | EN: Walk through each segment of the row.
  for (const segment of row) {
    // VI: Đặt font và màu trước khi đo để số đo chính xác. | EN: Set font and colour before measuring so the width is exact.
    applyTone(context, metrics.size, segment.tone);
    // VI: Đo bề rộng đoạn chữ. | EN: Measure the segment width.
    const textWidth = context.measureText(segment.text).width;
    // VI: Kiểm tra đoạn này có đang được trỏ chuột không. | EN: Check whether this segment is the one under the pointer.
    const hovered = segment.link && segment.link.id === frame.hoverId;
    // VI: Tô nền cho liên kết đang trỏ để báo hiệu bấm được. | EN: Fill a background behind a hovered link to signal it is clickable.
    if (hovered) {
      // VI: Dùng màu chữ liên kết làm nền đảo. | EN: Use the link colour as an inverted background.
      context.fillStyle = COLORS.link.fill;
      // VI: Tắt quầng sáng để khối nền sắc cạnh. | EN: Turn the glow off so the block stays crisp.
      context.shadowBlur = 0;
      // VI: Vẽ khối nền phủ cả chiều cao dòng. | EN: Paint the block across the full row height.
      context.fillRect(cursorX - 2, y, textWidth + 4, metrics.lineHeight * 0.96);
      // VI: Đổi màu chữ sang tối để tương phản trên nền sáng. | EN: Switch the text to a dark tone for contrast on the bright block.
      context.fillStyle = "#06102e";
    }
    // VI: Bật quầng sáng khi vẽ chữ. | EN: Enable the glow while drawing text.
    context.shadowBlur = metrics.size * 0.26;
    // VI: Vẽ chữ tại vị trí hiện tại. | EN: Draw the text at the current position.
    context.fillText(segment.text, cursorX, y);
    // VI: Nếu là liên kết thì ghi vùng bấm và gạch chân. | EN: For a link, record its hit box and underline it.
    if (segment.link) {
      // VI: Gạch chân mảnh ngay dưới chữ, trừ khi đang đảo màu. | EN: Draw a thin underline beneath the text unless it is inverted.
      if (!hovered) {
        // VI: Dùng màu liên kết cho đường gạch chân. | EN: Use the link colour for the underline.
        context.fillStyle = COLORS.link.fill;
        // VI: Tắt quầng sáng để đường kẻ mảnh. | EN: Turn the glow off so the line stays thin.
        context.shadowBlur = 0;
        // VI: Vẽ đường gạch chân. | EN: Paint the underline.
        context.fillRect(cursorX, y + metrics.size * 1.04, textWidth, Math.max(1, metrics.size * 0.055));
      }
      // VI: Lưu vùng bấm theo toạ độ canvas văn bản. | EN: Store the hit box in text canvas coordinates.
      frame.links.push({ id: segment.link.id, x: cursorX, y, w: textWidth, h: metrics.lineHeight, link: segment.link });
    }
    // VI: Dời con trỏ sang phải đúng bề rộng vừa vẽ. | EN: Move the cursor right by the width just drawn.
    cursorX += textWidth;
  }
  // VI: Trả về vị trí kết thúc dòng. | EN: Return the end position of the row.
  return cursorX;
}

// VI: Vẽ thanh trạng thái ở dòng cuối với tên máy và đồng hồ. | EN: Draw the status bar on the last row with the host name and a clock.
function drawStatus(context, width, metrics, frame) {
  // VI: Dùng cỡ chữ nhỏ hơn nội dung. | EN: Use a smaller size than the body text.
  const size = Math.max(10, metrics.size * 0.66);
  // VI: Đặt font và màu mờ. | EN: Apply the font and the dim colour.
  applyTone(context, size, "dim");
  // VI: Tắt quầng sáng cho thanh trạng thái gọn. | EN: Turn the glow off so the status bar stays tidy.
  context.shadowBlur = 0;
  // VI: Căn chữ theo góc trên trái. | EN: Align text to the top-left corner.
  context.textAlign = "left";
  // VI: Đặt đường cơ sở theo đỉnh chữ. | EN: Set the baseline to the top of the glyphs.
  context.textBaseline = "top";
  // VI: Vị trí dòng cuối cùng. | EN: Position of the last row.
  const y = metrics.padY + (metrics.rows - 1) * metrics.lineHeight;
  // VI: Nhãn người dùng và máy do phía React cung cấp. | EN: User and host label supplied by React.
  const label = frame.status || "";
  // VI: In nhãn ở bên trái. | EN: Print the label on the left.
  context.fillText(label, metrics.padX, y);
  // VI: Định dạng giờ hiện tại. | EN: Format the current time.
  const clock = new Date().toLocaleTimeString("en-GB", { hour12: false });
  // VI: Đo bề rộng chuỗi giờ. | EN: Measure the clock string width.
  const clockWidth = context.measureText(clock).width;
  // VI: Vẽ giờ ở mép phải. | EN: Draw the clock against the right edge.
  context.fillText(clock, width - metrics.padX - clockWidth, y);
  // VI: Hiện chỉ báo cuộn khi người dùng đã cuộn ngược. | EN: Show a scroll indicator when the user has scrolled up.
  if (frame.scroll > 0) {
    // VI: Nội dung chỉ báo. | EN: Indicator label.
    const hint = "↓ scroll";
    // VI: Đo bề rộng chỉ báo. | EN: Measure the indicator width.
    const hintWidth = context.measureText(hint).width;
    // VI: Đặt màu liên kết để chỉ báo nổi bật. | EN: Use the link colour so the indicator stands out.
    context.fillStyle = COLORS.link.fill;
    // VI: Vẽ chỉ báo bên trái đồng hồ. | EN: Draw the indicator to the left of the clock.
    context.fillText(hint, width - metrics.padX - clockWidth - hintWidth - size * 1.6, y);
  }
}

// VI: Vẽ toàn bộ màn hình terminal lên canvas 2D mà shader sẽ uốn cong. | EN: Paint the whole terminal screen onto the 2D canvas the shader will curve.
function paintTerminal(context, width, height, time) {
  // VI: Lấy khung dữ liệu hiện tại. | EN: Take the current data frame.
  const frame = getTerminalFrame();
  // VI: Xoá danh sách liên kết cũ trước khi ghi lại. | EN: Clear the previous link list before recording again.
  frame.links = [];
  // VI: Ghi lại kích thước canvas để xử lý chuột quy đổi đúng. | EN: Record the canvas size so pointer handling can map coordinates.
  frame.width = width;
  frame.height = height;

  // VI: Tạo nền chuyển sắc xanh broadcast như bản gốc. | EN: Build the broadcast blue gradient background as in the original.
  const wash = context.createLinearGradient(0, 0, 0, height);
  // VI: Điểm màu phía trên. | EN: Top colour stop.
  wash.addColorStop(0, "#212ec0");
  // VI: Điểm màu giữa. | EN: Middle colour stop.
  wash.addColorStop(0.62, "#1a22a4");
  // VI: Điểm màu phía dưới. | EN: Bottom colour stop.
  wash.addColorStop(1, "#141a86");
  // VI: Đặt lại phép biến đổi để vẽ kín canvas. | EN: Reset the transform so the fill covers the canvas.
  context.setTransform(1, 0, 0, 1, 0, 0);
  // VI: Tô nền. | EN: Fill the background.
  context.fillStyle = wash;
  context.fillRect(0, 0, width, height);

  // VI: Tính số đo bố cục. | EN: Compute the layout metrics.
  const metrics = measure(width, height);
  // VI: Chừa một dòng cho prompt và một dòng cho thanh trạng thái. | EN: Reserve one row for the prompt and one for the status bar.
  const historyRows = Math.max(1, metrics.rows - 2);
  // VI: Dựng toàn bộ dòng đã ngắt, có bộ nhớ đệm. | EN: Build every wrapped row, with caching.
  const rows = buildRows(frame, context, metrics);

  // VI: Cập nhật giới hạn cuộn và kẹp vị trí cuộn hiện tại. | EN: Update the scroll limit and clamp the current offset.
  frame.maxScroll = Math.max(0, rows.length - historyRows);
  frame.scroll = Math.min(Math.max(0, frame.scroll), frame.maxScroll);
  // VI: Vị trí kết thúc của cửa sổ hiển thị. | EN: End index of the visible window.
  const end = rows.length - frame.scroll;
  // VI: Vị trí bắt đầu của cửa sổ hiển thị. | EN: Start index of the visible window.
  const start = Math.max(0, end - historyRows);
  // VI: Lấy đúng phần dòng cần hiển thị. | EN: Take exactly the rows to display.
  const visible = rows.slice(start, end);

  // VI: Căn chữ theo góc trên trái. | EN: Align text to the top-left corner.
  context.textAlign = "left";
  context.textBaseline = "top";

  // VI: Bắt đầu vẽ từ lề trên. | EN: Start drawing from the top padding.
  let y = metrics.padY;
  // VI: Duyệt và vẽ từng dòng hiển thị. | EN: Iterate and draw each visible row.
  for (const row of visible) {
    // VI: Vẽ dòng tại vị trí hiện tại. | EN: Draw the row at the current position.
    drawRow(context, row, metrics.padX, y, metrics, frame);
    // VI: Xuống dòng. | EN: Advance to the next row.
    y += metrics.lineHeight;
  }

  // VI: Đo chuỗi nhắc lệnh để biết vị trí bắt đầu gõ. | EN: Measure the prompt string to know where typing starts.
  applyTone(context, metrics.size, "prompt");
  // VI: Bật quầng sáng cho prompt. | EN: Enable the glow for the prompt.
  context.shadowBlur = metrics.size * 0.26;
  // VI: Vẽ chuỗi nhắc lệnh ngay sau dòng cuối. | EN: Draw the prompt right after the last row.
  context.fillText(frame.prompt, metrics.padX, y);
  // VI: Vị trí ngay sau chuỗi nhắc lệnh. | EN: Position immediately after the prompt string.
  const promptWidth = context.measureText(frame.prompt).width;
  // VI: Bề ngang còn lại cho phần đang gõ. | EN: Remaining width for the typed input.
  const available = width - metrics.padX * 2 - promptWidth;
  // VI: Số ký tự tối đa vừa khung. | EN: Maximum characters that fit the frame.
  const maxChars = Math.max(1, Math.floor(available / (metrics.size * 0.6)));
  // VI: Nếu gõ quá dài thì chỉ hiển thị phần đuôi. | EN: If the input is too long, show only the tail.
  const shown = frame.input.length > maxChars ? frame.input.slice(frame.input.length - maxChars) : frame.input;

  // VI: Vẽ phần người dùng đang gõ với màu sáng. | EN: Draw the in-progress input in bright text.
  applyTone(context, metrics.size, "bright");
  // VI: Vẽ nội dung đang gõ. | EN: Draw the typed content.
  context.fillText(shown, metrics.padX + promptWidth, y);
  // VI: Đo bề rộng phần đã gõ để đặt con trỏ. | EN: Measure the typed width to place the caret.
  const inputWidth = context.measureText(shown).width;
  // VI: Tắt quầng sáng trước khi vẽ khối con trỏ. | EN: Turn the glow off before drawing the caret block.
  context.shadowBlur = 0;
  // VI: Con trỏ nhấp nháy theo thời gian shader truyền vào. | EN: Caret blinks using the time supplied by the shader.
  const caretVisible = Math.floor(time * 1.6) % 2 === 0;
  // VI: Chỉ vẽ con trỏ khi terminal đang được focus. | EN: Draw the caret only while the terminal holds focus.
  if (frame.focused) {
    // VI: Chỉ vẽ khi tới nhịp sáng. | EN: Draw only on the visible beat.
    if (caretVisible) {
      // VI: Tô khối con trỏ màu trắng sáng. | EN: Fill the caret block in bright white.
      context.fillStyle = "#eef2ff";
      // VI: Vẽ khối cao gần bằng dòng chữ. | EN: Draw the block nearly as tall as the line.
      context.fillRect(metrics.padX + promptWidth + inputWidth + 1, y + metrics.size * 0.08, Math.max(metrics.size * 0.55, 4), metrics.size * 1.02);
    }
  } else {
    // VI: Khi mất focus, vẽ viền rỗng để vẫn thấy vị trí nhập. | EN: When unfocused, draw a hollow block so the input position stays visible.
    context.strokeStyle = "rgba(226,231,255,0.55)";
    // VI: Viền mảnh một điểm ảnh. | EN: Use a thin one-pixel border.
    context.lineWidth = 1;
    // VI: Vẽ viền quanh ô con trỏ. | EN: Stroke the caret box.
    context.strokeRect(metrics.padX + promptWidth + inputWidth + 1.5, y + metrics.size * 0.08, Math.max(metrics.size * 0.55, 4), metrics.size * 1.02);
  }

  // VI: Vẽ thanh trạng thái ở dòng cuối. | EN: Draw the status bar on the last row.
  drawStatus(context, width, metrics, frame);
}

// VI: Bảng hàm vẽ theo biến thể mà bộ dựng gọi tới. | EN: Painter table by variant that the renderer calls.
export const CRT_SCREENS = {
  // VI: Biến thể màn hình xanh vẽ terminal tương tác. | EN: The blue-screen variant paints the interactive terminal.
  "blue-screen": paintTerminal,
};

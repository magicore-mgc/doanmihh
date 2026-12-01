// VI: Tạo một khung dữ liệu duy nhất dùng chung giữa React, bộ vẽ canvas và xử lý chuột. | EN: Create a single data frame shared by React, the canvas painter, and pointer handling.
export const terminalFrame = {
  // VI: Danh sách dòng đã in ra, mỗi dòng gồm nhiều đoạn văn bản. | EN: Printed lines, each holding several text segments.
  lines: [],
  // VI: Chuỗi nhắc lệnh hiển thị trước phần người dùng gõ. | EN: Prompt string shown before the typed input.
  prompt: "doanminh@portfolio:~$ ",
  // VI: Nội dung người dùng đang gõ, chưa gửi. | EN: Input the user is typing, not submitted yet.
  input: "",
  // VI: Nhãn máy ở thanh trạng thái, do phía React đồng bộ. | EN: Host label for the status bar, synced from React.
  status: "",
  // VI: Các ô bấm được của liên kết, do bộ vẽ ghi lại sau mỗi lần vẽ. | EN: Clickable link rectangles, rewritten by the painter on every paint.
  links: [],
  // VI: Mã của liên kết đang được trỏ chuột, dùng để tô sáng. | EN: Id of the link under the pointer, used for highlighting.
  hoverId: null,
  // VI: Terminal đang được focus bàn phím hay không. | EN: Whether the terminal currently holds keyboard focus.
  focused: false,
  // VI: Số dòng cuộn ngược từ cuối lên, 0 là đang ở cuối. | EN: Number of lines scrolled up from the bottom, 0 meaning the tail.
  scroll: 0,
  // VI: Số dòng tối đa có thể cuộn ngược, do bộ vẽ cập nhật. | EN: Maximum scrollback the painter reports.
  maxScroll: 0,
  // VI: Chiều rộng canvas văn bản tại lần vẽ gần nhất. | EN: Text canvas width from the latest paint.
  width: 1,
  // VI: Chiều cao canvas văn bản tại lần vẽ gần nhất. | EN: Text canvas height from the latest paint.
  height: 1,
  // VI: Hàm React gắn vào để chạy lệnh khi người dùng bấm một liên kết. | EN: React-supplied handler that runs a command when a link is clicked.
  onCommand: null,
  // VI: Bộ nhớ đệm các dòng đã ngắt, tránh đo lại chữ mỗi khung hình. | EN: Cache of wrapped rows so text is not measured on every frame.
  visualRows: [],
  // VI: Tham chiếu mảng dòng đã dùng để tạo bộ nhớ đệm. | EN: Reference to the line array the cache was built from.
  visualLines: null,
  // VI: Chiều rộng canvas đã dùng để tạo bộ nhớ đệm. | EN: Canvas width the cache was built for.
  visualWidth: 0,
  // VI: Chiều cao canvas đã dùng để tạo bộ nhớ đệm. | EN: Canvas height the cache was built for.
  visualHeight: 0,
};

// VI: Đọc khung dữ liệu hiện tại để bộ vẽ và xử lý chuột dùng chung. | EN: Read the current frame so the painter and pointer handling share it.
export function getTerminalFrame() {
  // VI: Trả về đúng một đối tượng được cập nhật tại chỗ. | EN: Return the single object that is updated in place.
  return terminalFrame;
}

// VI: Cập nhật nội dung khung từ phía React. | EN: Update the frame contents from the React side.
export function setTerminalFrame(next) {
  // VI: Gán danh sách dòng mới, bộ vẽ sẽ đọc ở lần vẽ kế tiếp. | EN: Assign the new line list, which the painter reads on its next paint.
  terminalFrame.lines = next.lines;
  // VI: Gán chuỗi nhắc lệnh mới. | EN: Assign the new prompt string.
  terminalFrame.prompt = next.prompt;
  // VI: Gán nội dung đang gõ mới. | EN: Assign the new in-progress input.
  terminalFrame.input = next.input;
}

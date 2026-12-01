// VI: Nhập bảng kiểu dáng để đọc đúng độ cong đang dùng. | EN: Import the style table to read the curvature actually in use.
import { CRT_STYLES } from "./crtScreens.js";
// VI: Nhập khung dữ liệu để lấy kích thước canvas và vùng bấm. | EN: Import the frame to read the canvas size and link boxes.
import { getTerminalFrame } from "./terminal-frame.js";

// VI: Độ cong màn hình của biến thể đang dùng, khớp với shader. | EN: Screen curvature of the active variant, matching the shader.
const CURVE = CRT_STYLES["blue-screen"].curve;

// VI: Tái hiện đúng hàm curve trong shader để quy đổi toạ độ. | EN: Reproduce the shader's curve function to map coordinates.
export function curveUv(u, v) {
  // VI: Đưa toạ độ về khoảng -1 tới 1 như shader. | EN: Move coordinates into the -1 to 1 range as the shader does.
  const x = u * 2 - 1;
  const y = v * 2 - 1;
  // VI: Thành phần bình phương hoán vị trục, giống biến o trong shader. | EN: The swapped-axis squared term, the shader's o variable.
  const offsetX = y * y;
  const offsetY = x * x;
  // VI: Cộng phần uốn cong theo từng trục. | EN: Add the curvature term per axis.
  const curvedX = x + x * offsetX * CURVE[0];
  const curvedY = y + y * offsetY * CURVE[1];
  // VI: Đưa về lại khoảng 0 tới 1. | EN: Bring the values back into the 0 to 1 range.
  return { x: curvedX * 0.5 + 0.5, y: curvedY * 0.5 + 0.5 };
}

// VI: Tìm liên kết nằm dưới con trỏ chuột hoặc ngón tay. | EN: Find the link under the mouse pointer or finger.
export function findLinkAt(host, clientX, clientY) {
  // VI: Lấy khung dữ liệu hiện tại. | EN: Read the current data frame.
  const frame = getTerminalFrame();
  // VI: Lấy kích thước thực tế của khung trên màn hình. | EN: Read the frame's real size on screen.
  const rect = host.getBoundingClientRect();
  // VI: Quy đổi toạ độ chuột sang hệ 0 tới 1. | EN: Convert pointer coordinates into the 0 to 1 space.
  const u = (clientX - rect.left) / rect.width;
  const v = 1 - (clientY - rect.top) / rect.height;
  // VI: Áp dụng độ cong để ra toạ độ trong canvas văn bản. | EN: Apply the curvature to get text canvas coordinates.
  const curved = curveUv(u, v);
  // VI: Bỏ qua khi điểm nằm ngoài vùng hiển thị. | EN: Ignore points outside the visible area.
  if (curved.x < 0 || curved.x > 1 || curved.y < 0 || curved.y > 1) return null;
  // VI: Đổi sang pixel của canvas văn bản, trục y lật từ dưới lên. | EN: Convert to text canvas pixels, flipping y from the bottom.
  const x = curved.x * frame.width;
  const y = (1 - curved.y) * frame.height;
  // VI: Trả về liên kết đầu tiên chứa điểm bấm. | EN: Return the first link containing the point.
  return frame.links.find((box) => x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) ?? null;
}

// VI: Đánh dấu đây là hook chạy phía client vì cần truy cập window. | EN: Mark this as a client hook because it needs access to window.
"use client";

// VI: Nhập hook đọc giá trị bên ngoài React mà vẫn an toàn khi render phía server. | EN: Import the hook that reads external values safely during server rendering.
import { useSyncExternalStore } from "react";

// VI: Câu truy vấn media dùng để phát hiện người dùng muốn giảm chuyển động. | EN: Media query used to detect that the user prefers reduced motion.
const QUERY = "(prefers-reduced-motion: reduce)";

// VI: Đăng ký lắng nghe thay đổi của thiết lập giảm chuyển động. | EN: Subscribe to changes of the reduced-motion setting.
function subscribe(onStoreChange) {
  // VI: Tạo đối tượng media query từ trình duyệt. | EN: Create the media query object from the browser.
  const mediaQuery = window.matchMedia(QUERY);
  // VI: Gọi lại hàm cập nhật mỗi khi thiết lập thay đổi. | EN: Call the update function whenever the setting changes.
  mediaQuery.addEventListener("change", onStoreChange);
  // VI: Trả về hàm hủy đăng ký để React dọn dẹp. | EN: Return the unsubscribe function so React can clean up.
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

// VI: Đọc giá trị hiện tại trên trình duyệt. | EN: Read the current value in the browser.
function getSnapshot() {
  // VI: Trả về true khi người dùng đã bật giảm chuyển động. | EN: Return true when the user has reduced motion enabled.
  return window.matchMedia(QUERY).matches;
}

// VI: Giá trị mặc định khi render phía server, nơi không tồn tại window. | EN: Default value during server rendering, where window does not exist.
function getServerSnapshot() {
  // VI: Mặc định cho phép chuyển động để HTML server và client khớp nhau. | EN: Default to allowing motion so server and client HTML match.
  return false;
}

// VI: Hook trả về true nếu người dùng yêu cầu giảm chuyển động. | EN: Hook returning true when the user asks for reduced motion.
export function useReducedMotion() {
  // VI: Đồng bộ giá trị media query với React mà không gây lệch hydrate. | EN: Sync the media query value with React without hydration mismatches.
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

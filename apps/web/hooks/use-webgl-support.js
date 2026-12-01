// VI: Đánh dấu đây là hook chạy phía client vì cần truy cập document. | EN: Mark this as a client hook because it needs access to document.
"use client";

// VI: Nhập hook đọc giá trị bên ngoài React mà vẫn an toàn khi render phía server. | EN: Import the hook that reads external values safely during server rendering.
import { useSyncExternalStore } from "react";

// VI: Lưu kết quả dò WebGL để chỉ chạy một lần cho cả phiên. | EN: Cache the WebGL probe result so it runs once per session.
let webglSupport = null;

// VI: Đọc khả năng WebGL, dò ở lần gọi đầu rồi dùng lại kết quả. | EN: Read WebGL capability, probing on the first call then reusing the result.
function getSnapshot() {
  // VI: Chỉ dò khi chưa có kết quả được lưu. | EN: Probe only when no result has been cached yet.
  if (webglSupport === null) {
    // VI: Tạo canvas tạm để thử lấy context WebGL. | EN: Create a temporary canvas to try obtaining a WebGL context.
    const probe = document.createElement("canvas");
    // VI: Lưu true hoặc false tuỳ trình duyệt có WebGL hay không. | EN: Cache true or false depending on whether the browser has WebGL.
    webglSupport = Boolean(probe.getContext("webgl"));
  }
  // VI: Trả về kết quả đã lưu. | EN: Return the cached result.
  return webglSupport;
}

// VI: Khả năng WebGL không đổi trong phiên nên không cần lắng nghe gì. | EN: WebGL capability does not change during a session, so nothing needs listening.
function subscribe() {
  // VI: Trả về hàm dọn dẹp rỗng theo yêu cầu của useSyncExternalStore. | EN: Return an empty cleanup as required by useSyncExternalStore.
  return () => {};
}

// VI: Giá trị mặc định khi render phía server, nơi chưa thể dò WebGL. | EN: Default during server rendering, where WebGL cannot be probed yet.
function getServerSnapshot() {
  // VI: Mặc định false để HTML server và client khớp nhau lúc hydrate. | EN: Default to false so server and client HTML match during hydration.
  return false;
}

// VI: Hook trả về true nếu trình duyệt hỗ trợ WebGL. | EN: Hook returning true when the browser supports WebGL.
export function useWebglSupport() {
  // VI: Đọc khả năng WebGL qua cơ chế store của React. | EN: Read WebGL capability through React's store mechanism.
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// VI: Đánh dấu đây là client component vì cần canvas, WebGL và sự kiện trình duyệt. | EN: Mark this as a client component because it needs a canvas, WebGL, and browser events.
"use client";

// VI: Nhập các móc React cần dùng. | EN: Import the React hooks needed here.
import { useEffect, useRef } from "react";
// VI: Nhập bộ dựng CRT đã vendor từ gói MIT. | EN: Import the CRT renderer vendored from the MIT package.
import { createCrtRenderer } from "@/lib/three/crt/crtRenderer.js";
// VI: Nhập hàm quy đổi toạ độ chuột qua độ cong màn hình. | EN: Import the pointer mapper that inverts the screen curvature.
import { findLinkAt } from "@/lib/three/crt/hit-test.js";
// VI: Nhập khung dữ liệu dùng chung với bộ vẽ. | EN: Import the data frame shared with the painter.
import { getTerminalFrame } from "@/lib/three/crt/terminal-frame.js";
// VI: Nhập CSS của khung canvas. | EN: Import the canvas frame styles.
import "@/styles/terminal.css";

// VI: Bộ tham số cố định cho biến thể blue-screen, giữ đúng cấu hình đã chốt. | EN: Fixed parameter set for the blue-screen variant, matching the agreed configuration.
const OPTIONS = {
    // VI: Biến thể màn hình xanh. | EN: The blue-screen variant.
    variant: "blue-screen",
    // VI: Tốc độ thời gian của hiệu ứng. | EN: Effect time scale.
    speed: 1,
    // VI: Tốc độ đánh chữ, không dùng cho biến thể này. | EN: Typing speed, unused by this variant.
    typeSpeed: 1,
    // VI: Cường độ chuyển động của nhiễu và dải cuộn. | EN: Motion strength for noise and the rolling band.
    motion: 1,
    // VI: Độ sáng, được xử lý ở lớp CSS nếu cần. | EN: Brightness, handled at the CSS layer if needed.
    brightness: 1,
    // VI: Độ mờ, được xử lý ở lớp CSS nếu cần. | EN: Opacity, handled at the CSS layer if needed.
    opacity: 1,
    // VI: Dịch màu, 0 là giữ nguyên. | EN: Hue rotation, 0 keeps the original.
    hue: 0,
    // VI: Độ bão hoà màu. | EN: Colour saturation.
    saturation: 1,
};

// VI: Khung canvas CRT phủ toàn màn hình, nhận chuột và chuyển tiếp liên kết. | EN: Full-screen CRT canvas frame that handles the pointer and forwards link clicks.
export function CrtScene({ onLink, onActivate }) {
    // VI: Tham chiếu tới khung chứa, dùng để đo kích thước. | EN: Reference to the host element, used for sizing.
    const hostRef = useRef(null);
    // VI: Tham chiếu tới canvas WebGL. | EN: Reference to the WebGL canvas.
    const canvasRef = useRef(null);
    // VI: Giữ callback mới nhất mà không phải dựng lại bộ dựng. | EN: Keep the latest callbacks without recreating the renderer.
    const linkRef = useRef(onLink);
    // VI: Giữ callback kích hoạt bàn phím mới nhất. | EN: Keep the latest keyboard activation callback.
    const activateRef = useRef(onActivate);

    // VI: Cập nhật tham chiếu callback sau mỗi lần render. | EN: Refresh the callback refs after every render.
    useEffect(() => {
        // VI: Gán callback bấm liên kết. | EN: Assign the link click callback.
        linkRef.current = onLink;
        // VI: Gán callback kích hoạt nhập liệu. | EN: Assign the input activation callback.
        activateRef.current = onActivate;
    });

    // VI: Dựng bộ dựng CRT một lần khi component xuất hiện. | EN: Create the CRT renderer once when the component mounts.
    useEffect(() => {
        // VI: Lấy phần tử khung và canvas đã gắn. | EN: Read the mounted host and canvas elements.
        const host = hostRef.current;
        const canvas = canvasRef.current;
        // VI: Bỏ qua nếu thiếu phần tử. | EN: Bail out when either element is missing.
        if (!host || !canvas) return undefined;
        // VI: Lấy khung dữ liệu dùng chung. | EN: Read the shared data frame.
        const frame = getTerminalFrame();
        // VI: Tạm thời công khai khung để kiểm tra trong trình duyệt. | EN: Temporarily expose the frame for browser inspection.
        if (typeof window !== "undefined") window.__crtFrame = frame;
        // VI: Tạm thời công khai hàm dò liên kết để kiểm tra toạ độ. | EN: Temporarily expose the link probe to verify coordinates.
        if (typeof window !== "undefined") window.__crtHit = (x, y) => findLinkAt(host, x, y);
        // VI: Khởi tạo bộ dựng với bộ tham số cố định. | EN: Create the renderer with the fixed options.
        const renderer = createCrtRenderer(host, canvas, () => OPTIONS);
        // VI: Đo kích thước lần đầu trước khi vẽ. | EN: Measure the size once before drawing.
        renderer.resize();

        // VI: Mã vòng lặp khung hình. | EN: Animation frame handle.
        let raf = 0;
        // VI: Hàm vẽ lặp lại theo nhịp màn hình. | EN: Draw function repeating on the display refresh.
        const loop = (now) => {
            // VI: Vẽ một khung với mốc thời gian hiện tại. | EN: Draw one frame with the current timestamp.
            renderer.render(now);
            // VI: Xin khung kế tiếp. | EN: Request the next frame.
            raf = requestAnimationFrame(loop);
        };
        // VI: Bắt đầu vòng lặp. | EN: Start the loop.
        raf = requestAnimationFrame(loop);

        // VI: Theo dõi thay đổi kích thước để cập nhật buffer. | EN: Watch size changes so the buffer follows the viewport.
        const observer = new ResizeObserver(() => renderer.resize());
        // VI: Quan sát khung phủ. | EN: Observe the host frame.
        observer.observe(host);

        // VI: Cập nhật liên kết đang trỏ và con trỏ chuột. | EN: Update the hovered link and the pointer cursor.
        const handlePointerMove = (event) => {
            // VI: Tìm liên kết dưới con trỏ. | EN: Find the link under the pointer.
            const hit = findLinkAt(host, event.clientX, event.clientY);
            // VI: Ghi mã liên kết để bộ vẽ tô sáng. | EN: Store the link id so the painter can highlight it.
            frame.hoverId = hit ? hit.id : null;
            // VI: Đổi con trỏ khi có thể bấm. | EN: Switch the cursor when the target is clickable.
            host.style.cursor = hit ? "pointer" : "default";
        };

        // VI: Xoá trạng thái trỏ khi chuột rời khung. | EN: Clear the hover state when the pointer leaves.
        const handlePointerLeave = () => {
            // VI: Bỏ tô sáng. | EN: Drop the highlight.
            frame.hoverId = null;
            // VI: Trả con trỏ về mặc định. | EN: Restore the default cursor.
            host.style.cursor = "default";
        };

        // VI: Kích hoạt nhập liệu ngay khi chạm để bàn phím ảo mở trên điện thoại. | EN: Activate input on touch so the virtual keyboard opens on phones.
        const handlePointerDown = () => {
            // VI: Gọi callback focus của component cha. | EN: Call the parent focus callback.
            activateRef.current?.();
        };

        // VI: Chạy hành động của liên kết khi bấm. | EN: Run the link action on click.
        const handleClick = (event) => {
            // VI: Tìm liên kết tại điểm bấm. | EN: Find the link at the click point.
            const hit = findLinkAt(host, event.clientX, event.clientY);
            // VI: Bỏ qua khi bấm vào vùng trống. | EN: Ignore clicks on empty space.
            if (!hit) return;
            // VI: Chuyển liên kết cho component cha xử lý. | EN: Hand the link to the parent component.
            linkRef.current?.(hit.link);
        };

        // VI: Cuộn lịch sử bằng con lăn chuột. | EN: Scroll the history with the mouse wheel.
        const handleWheel = (event) => {
            // VI: Không có gì để cuộn thì bỏ qua. | EN: Skip when there is nothing to scroll.
            if (!frame.maxScroll) return;
            // VI: Chặn cuộn trang để giữ thao tác trong terminal. | EN: Prevent page scrolling so the gesture stays inside the terminal.
            event.preventDefault();
            // VI: Cuộn lên khi lăn ngược, xuống khi lăn xuôi, mỗi bước ba dòng. | EN: Scroll up on wheel-up and down on wheel-down, three lines per step.
            frame.scroll = Math.min(
                Math.max(0, frame.scroll - Math.sign(event.deltaY) * 3),
                frame.maxScroll,
            );
        };

        // VI: Gắn các sự kiện chuột và cảm ứng. | EN: Attach the pointer and wheel events.
        host.addEventListener("pointermove", handlePointerMove);
        // VI: Gắn sự kiện rời khung. | EN: Attach the pointer-leave event.
        host.addEventListener("pointerleave", handlePointerLeave);
        // VI: Gắn sự kiện chạm để mở bàn phím. | EN: Attach the pointer-down event that opens the keyboard.
        host.addEventListener("pointerdown", handlePointerDown);
        // VI: Gắn sự kiện bấm liên kết. | EN: Attach the link click event.
        host.addEventListener("click", handleClick);
        // VI: Gắn sự kiện lăn chuột, cần non-passive để chặn cuộn trang. | EN: Attach the wheel event, non-passive so page scrolling can be blocked.
        host.addEventListener("wheel", handleWheel, { passive: false });

        // VI: Dọn dẹp khi component rời khỏi trang. | EN: Clean up when the component unmounts.
        return () => {
            // VI: Dừng vòng lặp vẽ. | EN: Stop the draw loop.
            cancelAnimationFrame(raf);
            // VI: Ngừng theo dõi kích thước. | EN: Stop watching the size.
            observer.disconnect();
            // VI: Gỡ toàn bộ sự kiện đã gắn. | EN: Remove every listener that was added.
            host.removeEventListener("pointermove", handlePointerMove);
            host.removeEventListener("pointerleave", handlePointerLeave);
            host.removeEventListener("pointerdown", handlePointerDown);
            host.removeEventListener("click", handleClick);
            host.removeEventListener("wheel", handleWheel);
            // VI: Giải phóng tài nguyên WebGL. | EN: Release the WebGL resources.
            renderer.dispose();
            // VI: Trả con trỏ về mặc định. | EN: Restore the default cursor.
            host.style.cursor = "default";
        };
    }, []);

    // VI: Trả về khung phủ chứa canvas. | EN: Return the full-screen frame holding the canvas.
    return (
        // VI: Khung cố định phủ toàn màn hình, nhận tương tác chuột. | EN: Fixed full-screen frame that accepts pointer input.
        <div ref={hostRef} className="crt-host">
            {/* VI: Canvas WebGL do bộ dựng điều khiển, ẩn với trình đọc màn hình. | EN: WebGL canvas driven by the renderer, hidden from screen readers. */}
            <canvas ref={canvasRef} className="crt-canvas" aria-hidden="true" />
        </div>
    );
}

// VI: Nhập trang terminal tương tác. | EN: Import the interactive terminal page.
import { Terminal } from "@/features/terminal/terminal";

// VI: Trang chủ là một shell Linux ả lập vẽ qua shader CRT. | EN: The home page is a fake Linux shell painted through the CRT shader.
export default function Home() {
    // VI: Render terminal toàn màn hình. | EN: Render the full-screen terminal.
    return <Terminal />;
}

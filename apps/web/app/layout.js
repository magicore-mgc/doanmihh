// VI: Nhập bộ font Geist và Geist Mono từ next/font. | EN: Import the Geist and Geist Mono fonts from next/font.
import { Geist, Geist_Mono } from "next/font/google";
// VI: Nhập CSS toàn cục từ thư mục styles thay vì app. | EN: Import global CSS from the styles folder instead of app.
import "@/styles/globals.css";

// VI: Khởi tạo font sans và gắn biến CSS cho nó. | EN: Initialize the sans font and attach its CSS variable.
const geistSans = Geist({
    // VI: Tên biến CSS dùng cho font sans. | EN: CSS variable name used for the sans font.
    variable: "--font-geist-sans",
    // VI: Chỉ tải bảng chữ Latin. | EN: Load only the Latin subset.
    subsets: ["latin"],
});

// VI: Khởi tạo font mono và gắn biến CSS cho nó. | EN: Initialize the mono font and attach its CSS variable.
const geistMono = Geist_Mono({
    // VI: Tên biến CSS dùng cho font mono. | EN: CSS variable name used for the mono font.
    variable: "--font-geist-mono",
    // VI: Chỉ tải bảng chữ Latin. | EN: Load only the Latin subset.
    subsets: ["latin"],
});

// VI: Metadata của trang, mô tả terminal portfolio. | EN: Page metadata describing the portfolio terminal.
export const metadata = {
    // VI: Tiêu đề tab trình duyệt. | EN: Browser tab title.
    title: "Doan Minh — Portfolio Terminal",
    // VI: Mô tả ngắn của trang. | EN: Short page description.
    description:
        "This is a portfolio website designed as an interactive terminal, showcasing the work and projects of Doan Minh.",
};

// VI: Layout gốc bao toàn bộ trang, giữ cấu trúc mặc định của Next.js. | EN: Root layout wrapping every page, keeping the default Next.js structure.
export default function RootLayout({ children }) {
    // VI: Render thẻ html với ngôn ngữ, font và chế độ chống răng cưa. | EN: Render the html tag with language, fonts, and antialiasing.
    return (
        <html
            // VI: Khai báo ngôn ngữ chính của trang là tiếng Anh. | EN: Declare English as the page's primary language.
            lang="en"
            // VI: Gắn hai biến font, bật chống răng cưa và ép dark mode vì nền CRT luôn tối. | EN: Attach both font variables, enable antialiasing, and force dark mode because the CRT backdrop is always dark.
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
        >
            {/* VI: Body chiếm toàn bộ chiều cao và xếp nội dung theo cột. | EN: Body fills the height and stacks content in a column. */}
            <body className="min-h-full flex flex-col">
                {/* VI: Bọc nội dung trong lớp xếp trên nền trang và vẫn kéo dài hết chiều cao. | EN: Wrap content in a layer above the page background while still filling the height. */}
                <div className="relative z-10 flex flex-1 flex-col">
                    {children}
                </div>
            </body>
        </html>
    );
}

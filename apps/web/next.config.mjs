// VI: Gợi ý kiểu cho đối tượng cấu hình Next.js. | EN: Type hint for the Next.js config object.
/** @type {import('next').NextConfig} */
const nextConfig = {
  // VI: Bật Cache Components của Next.js 16. | EN: Enable Next.js 16 Cache Components.
  cacheComponents: true,
  // VI: Bật prefetch một phần để điều hướng nhanh hơn. | EN: Enable partial prefetching for faster navigation.
  partialPrefetching: true,
  // VI: Cấu hình Turbopack cho dự án. | EN: Turbopack configuration for the project.
  turbopack: {
    // VI: Khai báo các rule xử lý file. | EN: Declare file-processing rules.
    rules: {
      // VI: Áp dụng loader Tailwind cho mọi file CSS. | EN: Apply the Tailwind loader to every CSS file.
      "*.css": {
        // VI: Dùng loader Tailwind chính thức cho Turbopack. | EN: Use the official Tailwind loader for Turbopack.
        loaders: ["@tailwindcss/turbopack"],
        // VI: Giữ nguyên loại đầu ra là CSS. | EN: Keep the output type as CSS.
        as: "*.css",
      },
    },
  },
};

// VI: Xuất cấu hình để Next.js sử dụng. | EN: Export the config for Next.js to use.
export default nextConfig;

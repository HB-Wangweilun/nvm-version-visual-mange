/** @type {import('tailwindcss').Config} */
module.exports = {
  // 关键：匹配 React 组件文件（jsx/tsx）
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // 覆盖 src 下所有 React 组件
  ],
  theme: {
    extend: {}, // 自定义主题（颜色、字体等）
  },
  plugins: [],
};

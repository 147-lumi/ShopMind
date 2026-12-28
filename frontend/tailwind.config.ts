/**
 * Tailwind CSS 主题配置
 * 定义前端项目的字体、颜色和阴影扩展
 */
import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Inter"',
          '"SF Pro Display"',
          '"Noto Sans SC"',
          '"PingFang SC"',
          '"Microsoft YaHei"',
          "system-ui",
          "sans-serif",
        ],
        mono: ['"JetBrains Mono"', '"SFMono-Regular"', "Consolas", "monospace"],
      },
      colors: {
        parchment: "#070b14",
        ink: "#eaf0fb",
        soot: "#c6d2e2",
        moss: "#22d3ee",
        brass: "#a78bfa",
        tomato: "#fb7185",
        mist: "#7c8aa0",
      },
      boxShadow: {
        line: "0 1px 0 rgba(255, 255, 255, 0.06)",
        panel: "0 24px 70px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;

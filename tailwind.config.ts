import type { Config } from "tailwindcss";

/**
 * نظام التصميم لمنصة سعي
 * لوحة ألوان فاخرة: أخضر زمردي عميق + ذهبي ناعم + خلفيات كريمية دافئة + فحمي داكن.
 * كل الألوان معرّفة كمتغيرات CSS في globals.css لدعم الوضع الداكن مستقبلًا.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // الأخضر الزمردي — هوية سعي الأساسية
        brand: {
          50: "hsl(var(--brand-50) / <alpha-value>)",
          100: "hsl(var(--brand-100) / <alpha-value>)",
          200: "hsl(var(--brand-200) / <alpha-value>)",
          300: "hsl(var(--brand-300) / <alpha-value>)",
          400: "hsl(var(--brand-400) / <alpha-value>)",
          500: "hsl(var(--brand-500) / <alpha-value>)",
          600: "hsl(var(--brand-600) / <alpha-value>)",
          700: "hsl(var(--brand-700) / <alpha-value>)",
          800: "hsl(var(--brand-800) / <alpha-value>)",
          900: "hsl(var(--brand-900) / <alpha-value>)",
          950: "hsl(var(--brand-950) / <alpha-value>)",
        },
        // الذهبي الناعم — لمسات فخامة
        gold: {
          50: "hsl(var(--gold-50) / <alpha-value>)",
          100: "hsl(var(--gold-100) / <alpha-value>)",
          200: "hsl(var(--gold-200) / <alpha-value>)",
          300: "hsl(var(--gold-300) / <alpha-value>)",
          400: "hsl(var(--gold-400) / <alpha-value>)",
          500: "hsl(var(--gold-500) / <alpha-value>)",
          600: "hsl(var(--gold-600) / <alpha-value>)",
          700: "hsl(var(--gold-700) / <alpha-value>)",
        },
        // الفحمي — النصوص الداكنة
        ink: {
          DEFAULT: "hsl(var(--ink) / <alpha-value>)",
          soft: "hsl(var(--ink-soft) / <alpha-value>)",
          muted: "hsl(var(--ink-muted) / <alpha-value>)",
        },
        // الخلفيات الكريمية والرمادية الفاتحة
        sand: {
          DEFAULT: "hsl(var(--sand) / <alpha-value>)",
          50: "hsl(var(--sand-50) / <alpha-value>)",
          100: "hsl(var(--sand-100) / <alpha-value>)",
          200: "hsl(var(--sand-200) / <alpha-value>)",
        },
        // ألوان دلالية للحالات
        success: "hsl(var(--success) / <alpha-value>)",
        warning: "hsl(var(--warning) / <alpha-value>)",
        danger: "hsl(var(--danger) / <alpha-value>)",
        info: "hsl(var(--info) / <alpha-value>)",

        background: "hsl(var(--background) / <alpha-value>)",
        surface: "hsl(var(--surface) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
      },
      fontFamily: {
        // خط ثمانية هو الخط الأساسي — راجع globals.css و public/fonts/README
        sans: ["var(--font-thmanyah)", "Tajawal", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px hsl(var(--ink) / 0.04), 0 8px 24px -12px hsl(var(--ink) / 0.12)",
        card: "0 1px 3px hsl(var(--ink) / 0.05), 0 12px 32px -16px hsl(var(--brand-900) / 0.18)",
        lift: "0 8px 40px -12px hsl(var(--brand-900) / 0.28)",
        gold: "0 8px 30px -10px hsl(var(--gold-500) / 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

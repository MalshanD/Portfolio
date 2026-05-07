/** @type {import('tailwindcss').Config} */
// Editorial palette — cream + carbon + ember.
// Tokens here mirror the CSS variables in src/index.css so we can use either
// (Tailwind utilities OR raw `var(--xxx)`) interchangeably.

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bg2: "var(--bg-2)",
        ink: "var(--ink)",
        ink2: "var(--ink-2)",
        inkSoft: "var(--ink-soft)",
        muted: "var(--muted)",
        line: "var(--line)",
        line2: "var(--line-2)",
        accent: "var(--accent)",
        accentSoft: "var(--accent-soft)",
        paper: "var(--paper)",
      },
      fontFamily: {
        serif: ["Fraunces", "Times New Roman", "Georgia", "serif"],
        sans: ["Inter", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1240px",
      },
      letterSpacing: {
        tightest: "-0.04em",
        eyebrow: "0.18em",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.5)", opacity: "0.7" },
        },
        drip: {
          "0%": { top: "-32px" },
          "100%": { top: "32px" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
        revealUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulse: "pulse 2.4s ease-in-out infinite",
        drip: "drip 1.8s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        revealUp: "revealUp 0.9s cubic-bezier(.2,.8,.2,1) both",
      },
      boxShadow: {
        editorial: "0 24px 60px -20px rgba(10,10,10,.25)",
      },
    },
  },
  plugins: [],
};

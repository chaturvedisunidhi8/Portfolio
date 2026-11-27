/**
 * Editorial palette (light + dark).
 *  paper — surfaces / background tints (warm off-white)
 *  ink   — type ramp (near-black → muted)
 *  pine  — the single accent (currently indigo), used sparingly for links, marks and the primary CTA
 *
 * Values are rgb triplets defined in src/index.css so the theme stays
 * swappable from one place; dark values live under [data-theme="dark"].
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        /** Hairlines — the page's main rhythm device. */
        line: {
          DEFAULT: 'rgb(var(--line) / <alpha-value>)',
          soft: 'rgb(var(--line-soft) / <alpha-value>)',
          firm: 'rgb(var(--line-firm) / <alpha-value>)',
        },
        paper: {
          0: 'rgb(var(--paper-0) / <alpha-value>)',
          50: 'rgb(var(--paper-50) / <alpha-value>)',
          100: 'rgb(var(--paper-100) / <alpha-value>)',
          200: 'rgb(var(--paper-200) / <alpha-value>)',
          300: 'rgb(var(--paper-300) / <alpha-value>)',
          400: 'rgb(var(--paper-400) / <alpha-value>)',
        },
        ink: {
          900: 'rgb(var(--ink-900) / <alpha-value>)',
          800: 'rgb(var(--ink-800) / <alpha-value>)',
          700: 'rgb(var(--ink-700) / <alpha-value>)',
          500: 'rgb(var(--ink-500) / <alpha-value>)',
          400: 'rgb(var(--ink-400) / <alpha-value>)',
          300: 'rgb(var(--ink-300) / <alpha-value>)',
        },
        pine: {
          50: 'rgb(var(--pine-50) / <alpha-value>)',
          100: 'rgb(var(--pine-100) / <alpha-value>)',
          300: 'rgb(var(--pine-300) / <alpha-value>)',
          500: 'rgb(var(--pine-500) / <alpha-value>)',
          600: 'rgb(var(--pine-600) / <alpha-value>)',
          700: 'rgb(var(--pine-700) / <alpha-value>)',
        },
      },
      keyframes: {
        caret: {
          '0%, 45%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        caret: 'caret 1.1s step-end infinite',
      },
    },
  },
  plugins: [
    /* `coarse:` — touch screens only, so mouse-driven layouts keep their compact sizing. */
    ({ addVariant }) => addVariant('coarse', '@media (pointer: coarse)'),
  ],
};

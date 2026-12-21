/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070c',
        graphite: '#0d111a',
        panel: '#131927',
        edge: 'rgba(255,255,255,0.09)',
        electric: '#2f7bff',
        cyan: { DEFAULT: '#22d3ee', soft: '#7ee7f7' },
        violet: { DEFAULT: '#8b5cf6', soft: '#b9a2fb' },
        // changes per section while scrolling (see lib/accent.ts)
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: { cine: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}

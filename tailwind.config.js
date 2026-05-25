/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0B14',
        bgDeep: '#06070A',
        ink: '#EAE6DD',
        gold: '#C9A86A',
        steel: '#7BA0C4',
        ember: '#D97757',
        sage: '#8FB48A',
        crimson: '#A03A3A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"EB Garamond"', 'Georgia', 'serif'],
        ui: ['Geist', 'Söhne', '"Helvetica Neue"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Geist Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

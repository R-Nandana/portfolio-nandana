/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink: '#0a0e17', panel: '#121927', electric: '#38bdf8', violet: '#a855f7' }, fontFamily: { display: ['Space Grotesk', 'sans-serif'], sans: ['DM Sans', 'sans-serif'], mono: ['DM Mono', 'monospace'] } } },
  plugins: [],
}

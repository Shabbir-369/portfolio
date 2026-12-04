/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        alabaster: '#F4F1EA',
        travertine: '#EAE5DA',
        obsidian: '#111419',
        slateInk: '#1A1D22',
        copper: '#C86432',
        cobalt: '#2D5BFF',
        sage: '#2E7D5B',
      },
    },
  },
  plugins: [],
};

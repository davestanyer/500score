/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  // Stops hover colours sticking after a tap on a phone.
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // These change with the theme. Their values are in src/index.css.
        table: 'var(--table)',
        paper: 'var(--paper)',
        sunk: 'var(--sunk)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        suit: 'var(--suit)',
        // These are the same in both themes, always with coal text on top.
        coal: '#15120f',
        gold: { DEFAULT: '#ffd23f', light: '#ffe48a' },
        coral: '#ff8f6b',
        sky: '#7cc4ff',
        mint: '#7fe0a8',
        danger: { DEFAULT: '#ff6352', light: '#ff8a7d' },
      },
      borderColor: { DEFAULT: 'var(--ink)' },
      borderWidth: { 3: '3px' },
      boxShadow: {
        'hard-sm': '3px 3px 0 var(--shadow)',
        hard: '6px 6px 0 var(--shadow)',
        'hard-lg': '10px 10px 0 var(--shadow)',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

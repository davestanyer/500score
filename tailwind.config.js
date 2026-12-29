/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // The brand colour: card-table green.
        felt: {
          300: '#7fcbae',
          500: '#1f7a5a',
          600: '#17664a',
          700: '#0f4f39',
        },
      },
    },
  },
  plugins: [],
};

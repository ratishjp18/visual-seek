/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bold violet / fuchsia brand
        brand: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        // Neutral scale inverted into a light lavender theme:
        // 950 = page background ... 50 = strongest text
        slate: {
          50:  '#10092e',
          100: '#1b1240',
          200: '#2b2052',
          300: '#3f3370',
          400: '#5b4d94',
          500: '#7c6fb0',
          600: '#a396d4',
          700: '#cfc4f5',
          800: '#e6defc',
          900: '#ffffff',
          950: '#f7f3ff',
        },
      },
      boxShadow: {
        pop: '4px 4px 0 0 #1b1240',
      },
    },
  },
  plugins: [],
}

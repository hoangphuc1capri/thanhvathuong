/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#8B1E2D',
          dark: '#68131F',
          light: '#A82A3A',
        },
        roseAccent: {
          DEFAULT: '#C83E4D',
          light: '#E26371',
          dark: '#A32B39',
          soft: '#F7D4D8'
        },
        roseWhite: '#FFF5F3',
        pureWhite: '#FFFFFF',
        textDark: '#2B1A1D',
        textMuted: '#6B5458',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

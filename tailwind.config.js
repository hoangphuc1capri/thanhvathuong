/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vintage: {
          green: '#284E3A',
          deepGreen: '#183426',
          lightGreen: '#EBF2EE',
          cream: '#FDFBF7',
          warmBg: '#F5EFEB',
          gold: '#C59B27',
          goldLight: '#E8D294',
          ruby: '#9B2226',
          deepRuby: '#671417',
          pastelPink: '#F3D5D8',
          pastelBeige: '#EFE7DA',
          pastelBlue: '#CFE0EB',
          textMain: '#2D2825',
          textMuted: '#6B645E'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cursive: ['"Great Vibes"', 'cursive'],
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
      boxShadow: {
        'envelope': '0 20px 40px -15px rgba(24, 52, 38, 0.25)',
        'card-soft': '0 10px 30px -5px rgba(45, 40, 37, 0.08)',
      }
    },
  },
  plugins: [],
}


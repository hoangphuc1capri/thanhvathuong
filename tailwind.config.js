/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFFDF8',        // 60% Trắng kem (Màu nền chính)
        moss: {
          DEFAULT: '#596B4F',    // 25% Xanh rêu (Màu phụ)
          dark: '#3F4F37',       // Xanh rêu đậm (Footer)
          light: '#728567',
        },
        burgundy: {
          DEFAULT: '#873442',    // 10% Burgundy (Màu nhấn chính)
          dark: '#682430',
          light: '#A34656',
        },
        champagne: '#E9DCD2',    // 5% Be champagne (Nền phụ)
        olive: '#A7AD91',        // Olive nhạt (Trang trí)
        charcoal: '#332D2A',     // Nâu than (Nội dung chữ)
        // Admin & Backward Compatibility mappings
        vintage: {
          deepGreen: '#596B4F',  // Xanh rêu
          green: '#3F4F37',      // Xanh rêu đậm
          ruby: '#873442',       // Burgundy
          gold: '#A7AD91',       // Olive
          goldLight: '#E9DCD2',  // Champagne
          warmBg: '#FFFDF8',     // Trắng kem
          text: '#332D2A',       // Nâu than
          textMuted: '#6B625B',  // Nâu nhạt
        },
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

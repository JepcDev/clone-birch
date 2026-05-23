/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        birch: {
          green: '#2a5c3e',      // Verde característico de Birch
          greenLight: '#e8f0ea', // Fondo verde claro
          beige: '#f9f6f0',      // Fondo beige/crema
          dark: '#1a1a1a',
          gray: '#4a4a4a',
          lightGray: '#f5f5f5',
          navy: '#2d3e50',
        }
      },
      fontSize: {
        'hero-main': ['56px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'hero-sub': ['20px', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}
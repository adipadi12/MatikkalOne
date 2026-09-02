/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        matikkal: {
          primary: '#0F5132',
          secondary: '#1B4332',
          accent: '#2D6A4F',
          gold: '#D4AF37',
          'gold-light': '#F3C623',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

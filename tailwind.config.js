/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'reveal': 'reveal 0.6s ease-in-out forwards',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0.2', transform: 'scale(0.95) rotate(-2deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        }
      }
    },
  },
  plugins: [],
}

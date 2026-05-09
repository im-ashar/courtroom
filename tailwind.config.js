/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      colors: {
        rose: {
          blush: '#FFF0F5',
          light: '#FFD6E7',
          DEFAULT: '#FF6B9D',
          dark: '#D63384',
        },
        wine: {
          light: '#7B2D5A',
          DEFAULT: '#4A0020',
          dark: '#2D0012',
        },
        gold: {
          light: '#F0D060',
          DEFAULT: '#D4AF37',
          dark: '#B8941F',
        },
        parchment: '#FDF3E3',
      },
      animation: {
        'gavel': 'gavel 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-heart': 'pulse-heart 1.5s ease-in-out infinite',
      },
      keyframes: {
        gavel: {
          '0%': { transform: 'rotate(-30deg)' },
          '50%': { transform: 'rotate(15deg)' },
          '100%': { transform: 'rotate(-30deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-heart': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
        },
      },
    },
  },
  plugins: [],
}


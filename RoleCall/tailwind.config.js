/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      gridTemplateColumns: {
        '70/30': '70% 28%',
      },
      colors: {
        mist: {
          50: '#f2f5f8',
          100: '#e3eaf0',
          200: '#c7d6e3',
          300: '#a3bcd1',
          500: '#6f93b3',
          600: '#5a7c9c',
          700: '#465f78',
        },
      },
    },
  },
  plugins: [],
};
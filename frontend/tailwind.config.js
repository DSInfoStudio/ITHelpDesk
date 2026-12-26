/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eff4ff',
          100: '#dce6fd',
          500: '#2a6df4',
          600: '#1b54d0',
          700: '#1642a8',
        },
      },
    },
  },
  plugins: [],
};
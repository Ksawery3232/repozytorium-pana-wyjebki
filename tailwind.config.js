/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        ink: '#171816',
        paper: '#f6f5f0',
        lime: '#d8f36a',
        muted: '#777a72',
      },
      boxShadow: {
        soft: '0 16px 50px rgba(23, 24, 22, .08)',
      },
    },
  },
  plugins: [],
};

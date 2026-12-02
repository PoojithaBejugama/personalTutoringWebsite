/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F1B2D',
        berry: { DEFAULT: '#A3175F', dark: '#860F4D', bright: '#E0457B' },
        mist: '#F3F4F7',
        ink: '#2B3648',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

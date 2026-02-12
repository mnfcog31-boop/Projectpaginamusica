/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mango: {
          50: '#fff7ed',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(249, 115, 22, 0.45), 0 20px 50px -20px rgba(249, 115, 22, 0.6)',
      },
      backgroundImage: {
        grain: 'radial-gradient(circle at 25% 25%, rgba(249, 115, 22, 0.2), transparent 35%), radial-gradient(circle at 85% 8%, rgba(56, 189, 248, 0.14), transparent 30%), radial-gradient(circle at 75% 90%, rgba(168, 85, 247, 0.15), transparent 30%)',
      },
    },
  },
  plugins: [],
};

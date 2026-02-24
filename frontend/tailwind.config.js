/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f1f7ff',
          100: '#e0edff',
          200: '#bdd8ff',
          300: '#8bb7ff',
          400: '#5290ff',
          500: '#2563eb',
          600: '#1d4fd8',
          700: '#1b3eb1',
          800: '#19358c',
          900: '#172c72',
        },
        accent: '#16a3b8',
      },
    },
  },
  plugins: [],
};


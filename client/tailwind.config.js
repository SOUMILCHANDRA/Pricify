/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amazon: {
          DEFAULT: '#FF9900',
          dark: '#232F3E',
        },
        flipkart: {
          DEFAULT: '#2874F0',
          yellow: '#ffe11b',
        },
      },
    },
  },
  plugins: [],
}

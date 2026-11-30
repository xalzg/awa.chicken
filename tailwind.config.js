/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        script: ['Caveat', 'cursive'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        awa: {
          red: '#B91C1C',
          darkred: '#7F1D1D',
          gold: '#F59E0B',
          yellow: '#FACC15',
          dark: '#111111',
          charcoal: '#1B1B1B',
          wa: '#25D366',
        },
      },
    },
  },
  plugins: [],
};

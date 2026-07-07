/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        spotify: {
          green: '#1DB954',
          greenDark: '#169847',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(29,185,84,0.25), 0 0 24px rgba(29,185,84,0.12)',
      },
    },
  },
  plugins: [],
}


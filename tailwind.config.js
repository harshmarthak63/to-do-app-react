export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 5s ease-in-out infinite',
      },
      colors: {
        primary: '#0D1117',
        secondary: '#161B22',
        accent: '#00FF88',
        highlight: '#00CC6A',
        textsoft: '#C9D1D9',
      }
    },
  },
  plugins: [],
}
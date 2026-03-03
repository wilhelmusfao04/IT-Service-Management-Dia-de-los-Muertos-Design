/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Día de los Muertos palette
        muertos: {
          orange: '#FF6B35',
          'orange-light': '#FF8C5A',
          pink: '#FF1493',
          'pink-light': '#FF69B4',
          purple: '#8B008B',
          'purple-light': '#9932CC',
          yellow: '#FFD700',
          'yellow-light': '#FFEC8B',
          turquoise: '#40E0D0',
          teal: '#008B8B',
          red: '#DC143C',
          black: '#1A1A2E',
          'dark-purple': '#16213E',
          cream: '#FFF8DC',
          marigold: '#FF9F1C',
        }
      },
      fontFamily: {
        fiesta: ['"Creepster"', '"Fredoka One"', 'cursive'],
        mexican: ['"Luckiest Guy"', '"Bangers"', 'cursive'],
      },
      backgroundImage: {
        'sugar-skull': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='2' fill='%23FF6B35' fill-opacity='0.1'/%3E%3Ccircle cx='10' cy='10' r='1.5' fill='%23FF1493' fill-opacity='0.1'/%3E%3Ccircle cx='50' cy='50' r='1.5' fill='%23FFD700' fill-opacity='0.1'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shake': 'shake 0.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #FF6B35, 0 0 10px #FF6B35' },
          '100%': { boxShadow: '0 0 20px #FF1493, 0 0 30px #FF1493' },
        },
        shake: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
      },
    },
  },
  plugins: [],
}

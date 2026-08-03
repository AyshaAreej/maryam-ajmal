/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          dark: '#07120c',
          deep: '#0b1a12',
          card: '#0e2619',
          emerald: '#1b3b2b',
          sage: '#8ba892',
          bark: '#5c4335',
        },
        gold: {
          DEFAULT: '#d4af37',
          light: '#e6c65b',
          dark: '#b38f2a',
        }
      },
      fontFamily: {
        'serif-editorial': ['"Cormorant Garamond"', 'Georgia', 'serif'],
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'sans-modern': ['"Outfit"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

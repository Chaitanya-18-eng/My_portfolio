/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#141416',
        foreground: '#ffffff',
        'neo-charcoal': '#141416',
        'neo-charcoal-card': '#1b1b1f',
        'neo-charcoal-light': '#26262c',
        'neo-yellow': '#FFDE59',
        'neo-neon': '#00FFFF',
      },
      boxShadow: {
        'neobrutal': '4px 4px 0px #000',
        'neobrutal-lg': '8px 8px 0px #000',
        'neobrutal-hover': '2px 2px 0px #000',
      }
    },
  },
  plugins: [],
}

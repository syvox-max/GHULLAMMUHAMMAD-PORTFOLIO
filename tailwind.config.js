/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '420px',
      },
      colors: {
        charcoal: {
          950: '#0b0b0b',
          900: '#121212',
          850: '#161616',
          800: '#1c1c1c',
          700: '#262626',
          600: '#333333',
          500: '#525252',
          400: '#737373',
          300: '#a3a3a3',
          200: '#d4d4d4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'halo': '0 0 80px 20px rgba(255, 255, 255, 0.12), 0 0 160px 40px rgba(255, 255, 255, 0.05)',
        'halo-sm': '0 0 40px 10px rgba(255, 255, 255, 0.08)',
        'glow-white': '0 0 25px rgba(255, 255, 255, 0.35)',
        'glow-subtle': '0 10px 30px -10px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crimson: {
          300: '#E24C6D',
          400: '#D2244C',
          500: '#9E1B32', // Softer luxury ruby crimson
          600: '#821327',
          700: '#680D1D',
          800: '#500815',
          900: '#38040E',
        },
        champagne: {
          300: '#E4D3B4',
          400: '#D5BE97',
          500: '#C4A676', // Warm Champagne Gold from 24/7 & stats
          600: '#A88B58',
          700: '#866C3E',
        },
        cream: {
          50: '#FDFBF7', // Light creamy off-white background
          100: '#F9F6F0', // Main background from reference image
          200: '#F2EBE0',
          300: '#E5DACB',
        },
        gold: {
          300: '#FDE68A',
          400: '#F6C547',
          500: '#E6A817',
          600: '#C48A00',
          700: '#9A6D00',
        },
        dark: {
          950: '#221C1E', // Softer luxury warm dark mode
          900: '#2E2529', // Softer dark card background
          800: '#3D3136', // Softer dark input/badge background
          750: '#4B3C42',
          700: '#5A4A51',
          600: '#79666F',
        },
        platinum: '#F3F4F6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Cormorant Garamond', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'soft-pulse': 'soft-pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'reveal': 'reveal 1s ease forwards',
      },
      keyframes: {
        'soft-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(158, 27, 50, 0.2)' },
          '100%': { boxShadow: '0 0 40px rgba(158, 27, 50, 0.5)' },
        },
        reveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #9E1B32 0%, #821327 50%, #680D1D 100%)',
        'dark-gradient': 'linear-gradient(180deg, #221C1E 0%, #2E2529 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(158,27,50,0.08) 0%, rgba(46,37,41,0.4) 100%)',
      },
      boxShadow: {
        'gold': '0 0 30px rgba(158, 27, 50, 0.25)',
        'gold-lg': '0 0 60px rgba(158, 27, 50, 0.3)',
        'luxury': '0 25px 80px -15px rgba(0,0,0,0.6)',
        'inset-gold': 'inset 0 1px 0 rgba(158, 27, 50, 0.25)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        mono: ['"DM Mono"', 'monospace'],
        sans: ['Outfit', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0e0e0e',
          50: '#f5f5f0',
          100: '#e8e8e0',
          200: '#c8c8bc',
          300: '#a0a094',
          400: '#6e6e64',
          500: '#4a4a42',
          600: '#2e2e28',
          700: '#1c1c18',
          800: '#121210',
          900: '#0e0e0e',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light: '#e8d5a3',
          dark: '#8a6f2e',
        },
        cream: '#f9f7f2',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-in': 'slideIn 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideIn: {
          '0%': { opacity: 0, transform: 'translateX(-16px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

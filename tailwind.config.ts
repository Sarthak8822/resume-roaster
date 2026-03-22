/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-space-mono)', 'monospace'],
      },
      colors: {
        fire: '#FF4500',
        'fire-light': '#FF6B35',
        gold: '#FFB800',
        ember: '#CC3300',
        ash: {
          50: '#F0EDE8',
          200: '#8A8782',
          400: '#4A4845',
          700: '#1A1A1E',
          800: '#111113',
          900: '#0A0A0B',
        },
        green: '#00C896',
      },
      animation: {
        flicker: 'flicker 4s ease-in-out infinite',
        pulse2: 'pulse2 1.5s infinite',
        firebar: 'firebar 0.9s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%, 88%, 100%': { opacity: '1' },
          '90%': { opacity: '0.75' },
          '93%': { opacity: '1' },
          '96%': { opacity: '0.6' },
          '98%': { opacity: '1' },
        },
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.6)' },
        },
        firebar: {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '1' },
          '50%': { transform: 'scaleY(0.5)', opacity: '0.5' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

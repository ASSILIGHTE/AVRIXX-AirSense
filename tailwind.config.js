/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aqi: {
          good: {
            DEFAULT: '#10B981',
            bg: '#ECFDF5',
            darkBg: '#064E3B',
            text: '#047857',
            border: '#A7F3D0'
          },
          moderate: {
            DEFAULT: '#F59E0B',
            bg: '#FEF3C7',
            darkBg: '#78350F',
            text: '#B45309',
            border: '#FDE68A'
          },
          unhealthySensitive: {
            DEFAULT: '#F97316',
            bg: '#FFEDD5',
            darkBg: '#7C2D12',
            text: '#C2410C',
            border: '#FED7AA'
          },
          unhealthy: {
            DEFAULT: '#EF4444',
            bg: '#FEE2E2',
            darkBg: '#7F1D1D',
            text: '#B91C1C',
            border: '#FCA5A5'
          },
          veryUnhealthy: {
            DEFAULT: '#8B5CF6',
            bg: '#F3E8FF',
            darkBg: '#4C1D95',
            text: '#6D28D9',
            border: '#DDD6FE'
          },
          hazardous: {
            DEFAULT: '#881337',
            bg: '#FFE4E6',
            darkBg: '#4C0519',
            text: '#9F1239',
            border: '#FECDD3'
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 10px 30px -4px rgba(0, 0, 0, 0.08)',
        'glow-good': '0 0 25px rgba(16, 185, 129, 0.25)',
        'glow-moderate': '0 0 25px rgba(245, 158, 11, 0.25)',
        'glow-unhealthySensitive': '0 0 25px rgba(249, 115, 22, 0.25)',
        'glow-unhealthy': '0 0 25px rgba(239, 68, 68, 0.25)',
        'glow-veryUnhealthy': '0 0 25px rgba(139, 92, 246, 0.25)',
        'glow-hazardous': '0 0 25px rgba(136, 19, 55, 0.25)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

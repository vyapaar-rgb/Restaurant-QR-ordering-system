/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#DC2626',
          'red-dark': '#B91C1C',
          'red-deep': '#881337',
          orange: '#EA580C',
          'orange-light': '#F97316',
          amber: '#F59E0B',
          'amber-light': '#FBBF24',
          cream: '#FFFDF9',
          'cream-warm': '#FFF8ED',
          'cream-dark': '#F5EBE1',
          charcoal: '#111827',
          'charcoal-light': '#1F2937',
          'charcoal-deep': '#0A0F1D',
          veg: '#16A34A',
          nonveg: '#DC2626'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(220, 38, 38, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'card': '0 8px 30px -4px rgba(17, 24, 39, 0.08), 0 2px 8px -2px rgba(17, 24, 39, 0.04)',
        'hover': '0 20px 40px -8px rgba(220, 38, 38, 0.2), 0 8px 16px -4px rgba(17, 24, 39, 0.08)',
        'glow-red': '0 0 25px -4px rgba(220, 38, 38, 0.45)',
        'glow-orange': '0 0 25px -4px rgba(234, 88, 12, 0.45)',
      },
      animation: {
        'float-slow': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
        'steam': 'steam 3s ease-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.03)' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0.8' },
          '50%': { transform: 'translateY(-15px) scaleX(1.2)', opacity: '0.4' },
          '100%': { transform: 'translateY(-30px) scaleX(1.5)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}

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
          50: '#F0F7FF',
          100: '#E0EFFF',
          200: '#BAE0FD',
          300: '#7DC8FC',
          400: '#38ACF8',
          500: '#0E8DF0',
          600: '#0270D2',
          700: '#0358AB',
          800: '#074B8D',
          900: '#0C3F73',
          950: '#08274B',
        },
        navy: {
          800: '#0E1F38',
          900: '#0A1526',
          950: '#050B14'
        },
        kongu: {
          gold: '#F59E0B',
          ochre: '#D97706',
          turmeric: '#FBBF24',
          palm: '#059669',
          terracotta: '#C2410C',
          clay: '#78350F',
          silk: '#FFFBEB'
        },
        accent: {
          emerald: '#10B981',
          amber: '#F59E0B',
          coral: '#FF6B6B'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(14, 141, 240, 0.08), 0 2px 8px 0 rgba(0, 0, 0, 0.04)',
        'glass-hover': '0 16px 40px 0 rgba(14, 141, 240, 0.16), 0 4px 12px 0 rgba(0, 0, 0, 0.06)',
        'blue-glow': '0 0 25px rgba(14, 141, 240, 0.35)',
        'kongu-glow': '0 0 25px rgba(245, 158, 11, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'kongu-gradient': 'linear-gradient(135deg, #0A1526 0%, #0C3F73 60%, #78350F 100%)',
      }
    },
  },
  plugins: [],
}

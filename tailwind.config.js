/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101C2C',
          50: '#F2F5F9',
          100: '#E1E8F0',
          700: '#1B2A40',
          800: '#16233A',
          900: '#101C2C',
          950: '#0B1420',
        },
        charcoal: {
          DEFAULT: '#171B22',
          light: '#222835',
        },
        copper: {
          DEFAULT: '#D97835',
          50: '#FDF3EC',
          100: '#FAE3D3',
          200: '#F4C7A4',
          300: '#EDA76F',
          400: '#D97835',
          500: '#C4641F',
          600: '#A14F16',
          700: '#7D3D12',
        },
        warmwhite: '#F7F8FA',
        lightgrey: '#E8ECF1',
        slate: {
          DEFAULT: '#64748B',
          light: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};

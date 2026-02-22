/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#EEF1F8',
          100: '#D5DCF0',
          200: '#A8B7E0',
          300: '#6E88C9',
          400: '#3D61AE',
          DEFAULT: '#1B2B4B',
          600: '#162340',
          700: '#101A30',
          800: '#0B1220',
          900: '#060A12',
          dark: '#0F1A2E',
          light: '#2D4270',
        },
        orange: {
          50:  '#FFF3EC',
          100: '#FFE2CC',
          200: '#FFB98A',
          300: '#FF8F48',
          DEFAULT: '#F96E2A',
          500: '#D45210',
          600: '#B04008',
          700: '#8A3006',
          dark: '#D45210',
          light: '#FFAD6F',
        },
        'sky-breeze': '#A8D8EA',
        'sky-light': '#D6EEF8',
        'sky-dark': '#5BAECB',
        cream: {
          DEFAULT: '#FDF6EC',
          warm: '#F5EAD7',
        },
        steel: '#5C7EA8',
        sage: '#3EAD72',
      },
      fontFamily: {
        display: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-hero':   'linear-gradient(135deg, #0F1A2E 0%, #1B2B4B 50%, #2D4270 100%)',
        'gradient-orange': 'linear-gradient(135deg, #F96E2A 0%, #FFAD6F 100%)',
      },
      boxShadow: {
        'card':    '0 4px 24px rgba(27, 43, 75, 0.08)',
        'card-lg': '0 8px 40px rgba(27, 43, 75, 0.14)',
        'orange':  '0 4px 20px rgba(249, 110, 42, 0.35)',
        'orange-lg': '0 8px 32px rgba(249, 110, 42, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':      'float 6s ease-in-out infinite',
        'ping-slow':  'ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite',
        'fade-in':    'fadeIn 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

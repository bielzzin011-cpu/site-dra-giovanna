/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        brand: {
          blue:      '#1B5080',
          'blue-light': '#2D7AB5',
          'blue-pale': '#EBF4FC',
          coral:     '#E07B63',
          'coral-light': '#F5C4B8',
          'coral-pale': '#FEF4F1',
          purple:    '#8B7BB0',
          'purple-light': '#C5BAE0',
          'purple-pale': '#F3F0FA',
          green:     '#5BA68A',
          'green-light': '#A3D4C2',
          'green-pale': '#EEF8F4',
        },
        neutral: {
          50:  '#FAFAFA',
          100: '#F5F5F5',
          200: '#EBEBEB',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft':    '0 4px 24px 0 rgba(27,80,128,0.08)',
        'medium':  '0 8px 40px 0 rgba(27,80,128,0.12)',
        'strong':  '0 16px 64px 0 rgba(27,80,128,0.18)',
        'card':    '0 2px 16px 0 rgba(0,0,0,0.06)',
        'float':   '0 8px 32px 0 rgba(0,0,0,0.14)',
      },
      animation: {
        'fade-up':     'fadeUp 0.7s ease forwards',
        'fade-in':     'fadeIn 0.6s ease forwards',
        'float':       'float 3s ease-in-out infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'pulse-ring':  'pulseRing 2s ease-out infinite',
        'slide-in-right': 'slideInRight 0.5s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(91,166,138,0.5)' },
          '70%':  { transform: 'scale(1)',    boxShadow: '0 0 0 12px rgba(91,166,138,0)' },
          '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(91,166,138,0)' },
        },
        slideInRight: {
          '0%':   { opacity: '0', transform: 'translateX(32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'sans-serif']
      },
      colors: {
        ink: {
          50: '#F6F7F9',
          100: '#EDEFF3',
          200: '#DDE1E8',
          300: '#C2C8D4',
          400: '#8D95A6',
          500: '#646D80',
          600: '#4A5265',
          700: '#343B4C',
          800: '#1F2433',
          900: '#12161F',
          950: '#0B0E15'
        },
        violet: {
          50: '#F4F2FF',
          100: '#EAE6FF',
          200: '#D7CFFF',
          300: '#B9AAFF',
          400: '#9A82FB',
          500: '#7C5CF5',
          600: '#6A45E8',
          700: '#5A34CC',
          800: '#4A2BA6',
          900: '#3D2685'
        },
        electric: {
          400: '#4F8CFF',
          500: '#2F6FF0',
          600: '#1F57D6'
        }
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18, 22, 31, 0.04), 0 4px 16px -4px rgba(18, 22, 31, 0.08)',
        lift: '0 2px 4px rgba(18, 22, 31, 0.04), 0 12px 32px -8px rgba(18, 22, 31, 0.14)',
        pop: '0 24px 60px -12px rgba(18, 22, 31, 0.28)'
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem'
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        'slide-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' }
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(.97)' },
          to: { opacity: '1', transform: 'scale(1)' }
        }
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out both',
        'fade-up': 'fade-up .3s cubic-bezier(.16,1,.3,1) both',
        'slide-in': 'slide-in .28s cubic-bezier(.16,1,.3,1) both',
        'scale-in': 'scale-in .18s ease-out both'
      }
    }
  },
  plugins: []
}

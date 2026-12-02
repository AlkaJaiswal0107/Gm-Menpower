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
        primary: {
          50: '#F5F6FF',
          100: '#EEF0FF',
          200: '#D8DCFF',
          300: '#B5BCFF',
          400: '#8A84FA',
          500: '#6958F5', // Secondary Purple
          600: '#5545E8', // Primary Purple
          700: '#4536CC',
          800: '#3529A8',
          900: '#272085',
          950: '#18213A', // Primary Text
        },
        lavender: {
          50: '#F5F6FF',
          100: '#EEF0FF',
          500: '#6958F5',
        },
        surface: {
          soft: '#F5F6FF',
          lavender: '#EEF0FF',
          card: '#FFFFFF',
          border: '#E6E8F0',
        },
        ink: {
          primary: '#18213A',
          secondary: '#64708A',
        },
        status: {
          success: '#16A36A',
          warning: '#E9A23B',
          danger: '#E05252',
          info: '#4385E8',
        },
        secondary: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
        },
        accent: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'glass': 'linear-gradient(rgba(255,255,255,0.08), rgba(255,255,255,0.08))',
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
      borderWidth: {
        '3': '3px',
      },
      borderColor: {
        'gradient': 'linear-gradient(90deg, #6366f1, #a78bfa)',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'premium': '0 10px 40px -10px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F7F3EC',
          soft: '#FBF8F3',
          sand: '#EFE8DC',
          border: '#E4DACB',
        },
        espresso: {
          DEFAULT: '#261C16',
          deep: '#1B130F',
          card: '#32251E',
          border: '#43332A',
        },
        terracotta: {
          DEFAULT: '#D95338',
          hover: '#C24329',
          soft: '#FBEAE5',
          glow: 'rgba(217, 83, 56, 0.22)',
        },
        ink: {
          DEFAULT: '#221A15',
          muted: '#6B5D52',
          subtle: '#96877B',
        },
        primary: {
          50: '#fdf4f2',
          100: '#fbeae5',
          200: '#f7d2c8',
          300: '#f0b19f',
          400: '#e67d62',
          500: '#d95338',
          600: '#c24329',
          700: '#a1341f',
          800: '#852d1d',
          900: '#6e281b',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in',
        slideUp: 'slideUp 0.6s ease-out',
        float: 'float 4s ease-in-out infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(0.24, 0, 0.38, 1) infinite',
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
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.8' },
          '70%': { transform: 'scale(1.9)', opacity: '0' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}

export default config

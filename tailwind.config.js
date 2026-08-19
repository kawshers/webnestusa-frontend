/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#070B14',
          900: '#0B1120',
          800: '#111827',
          700: '#1B2436',
          600: '#2A3550',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
        },
        electric: {
          500: '#3B82F6',
          600: '#2563EB',
        },
        mist: '#94A3B8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(180deg, rgba(34,211,238,0.08) 0%, rgba(11,17,32,0) 60%)',
        'glow-cyan': 'radial-gradient(circle at 50% 0%, rgba(34,211,238,0.18), transparent 60%)',
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

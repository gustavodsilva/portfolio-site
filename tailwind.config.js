/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15171C',
        graphite: '#4A4E57',
        mist: '#8A8F99',
        paper: '#FFFFFF',
        cloud: '#F6F7F9',
        line: '#E5E7EB',
        accent: {
          DEFAULT: '#4F46E5',
          soft: '#EEF0FD',
          deep: '#332FA6',
        },
        signal: '#0EA5A5',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '18px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(21,23,28,0.04), 0 8px 24px -12px rgba(21,23,28,0.10)',
        panel: '0 20px 60px -20px rgba(21,23,28,0.25)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both',
        pulseDot: 'pulseDot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

//adds
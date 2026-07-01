/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0A0D12',
        panel: '#11151C',
        panelraised: '#161B24',
        line: '#232A36',
        muted: '#7C8798',
        ink: '#E6EAF0',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(-12px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'bar-fill': {
          '0%': { width: '0%' },
        },
      },
      animation: {
        'toast-in': 'toast-in 0.25s ease-out',
      },
    },
  },
  plugins: [],
};

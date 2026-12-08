/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="studio-dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--ds-p-color-slate-50)',
          100: 'var(--ds-p-color-slate-100)',
          200: 'var(--ds-p-color-cyan-300)',
          300: 'var(--ds-p-color-cyan-300)',
          400: 'var(--ds-color-accent-default)',
          500: 'var(--ds-color-accent-default)',
          600: 'var(--ds-color-accent-hover)',
          700: 'var(--ds-color-text-accent)',
          800: 'var(--ds-p-color-cyan-700)',
          900: 'var(--ds-color-accent-contrast)',
        },
        success: 'var(--ds-color-status-success)',
        warning: 'var(--ds-color-status-warning)',
        error: 'var(--ds-color-status-danger)',
        info: 'var(--ds-color-status-info)',
        neutral: {
          0: 'var(--ds-p-color-white)',
          50: 'var(--ds-p-color-slate-50)',
          100: 'var(--ds-p-color-slate-100)',
          200: 'var(--ds-p-color-slate-200)',
          300: 'var(--ds-p-color-slate-300)',
          400: 'var(--ds-p-color-slate-400)',
          500: 'var(--ds-p-color-slate-500)',
          600: 'var(--ds-p-color-slate-600)',
          700: 'var(--ds-p-color-slate-700)',
          800: 'var(--ds-p-color-slate-800)',
          900: 'var(--ds-p-color-slate-900)',
          1000: 'var(--ds-p-color-black)',
        },
        surface: {
          canvas: 'var(--ds-color-bg-canvas)',
          panel: 'var(--ds-color-bg-panel)',
          elevated: 'var(--ds-color-bg-elevated)',
        },
        content: {
          primary: 'var(--ds-color-text-primary)',
          secondary: 'var(--ds-color-text-secondary)',
          muted: 'var(--ds-color-text-muted)',
        },
      },
      fontFamily: {
        primary: 'var(--ds-p-font-sans)',
        secondary: 'var(--ds-p-font-sans)',
        mono: 'var(--ds-p-font-mono)',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        glow: 'var(--ds-shadow-glow)',
        'glow-lg': '0 0 40px var(--ds-color-accent-soft)',
      },
      transitionDuration: {
        fast: 'var(--ds-motion-duration-fast)',
        normal: 'var(--ds-motion-duration-normal)',
        slow: 'var(--ds-motion-duration-slow)',
      },
      transitionTimingFunction: {
        'bounce-out': 'var(--ds-p-motion-ease-emphasized)',
        smooth: 'var(--ds-motion-ease-standard)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        float: 'float 3s ease-in-out infinite',
        glow: 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(34, 211, 238, 0.2)' },
          '100%': { boxShadow: '0 0 30px rgba(34, 211, 238, 0.4)' },
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Bricolage Grotesque', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        surface: {
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          850: '#172033',
          900: '#0f172a',
          950: '#080e1a',
        },
        success: { 400: '#4ade80', 500: '#22c55e', 600: '#16a34a' },
        warning: { 400: '#fb923c', 500: '#f97316', 600: '#ea580c' },
        danger:  { 400: '#f87171', 500: '#ef4444', 600: '#dc2626' },
        accent:  { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' },
      },
      boxShadow: {
        'glow':        '0 0 20px rgba(59,130,246,0.15)',
        'glow-sm':     '0 0 10px rgba(59,130,246,0.12)',
        'card':        '0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)',
        'card-dark':   '0 1px 3px rgba(0,0,0,0.4),  0 4px 16px rgba(0,0,0,0.3)',
        'glass':       '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)',
        'glass-dark':  '0 8px 32px rgba(0,0,0,0.4),  inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-light': `
          radial-gradient(at 20% 20%, rgba(59,130,246,0.08) 0px, transparent 50%),
          radial-gradient(at 80% 80%, rgba(139,92,246,0.06) 0px, transparent 50%),
          radial-gradient(at 50% 50%, rgba(16,185,129,0.04) 0px, transparent 70%)
        `,
        'mesh-dark': `
          radial-gradient(at 20% 20%, rgba(59,130,246,0.12) 0px, transparent 50%),
          radial-gradient(at 80% 80%, rgba(139,92,246,0.08) 0px, transparent 50%),
          radial-gradient(at 50% 50%, rgba(16,185,129,0.05) 0px, transparent 70%)
        `,
      },
      animation: {
        'fade-in':     'fadeIn 0.4s ease-out',
        'slide-up':    'slideUp 0.4s ease-out',
        'slide-in-r':  'slideInRight 0.3s ease-out',
        'pulse-slow':  'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:       { from: { opacity: '0' },                       to: { opacity: '1' } },
        slideUp:      { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { from: { opacity: '0', transform: 'translateX(16px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
      },
      transitionDuration: { 250: '250ms', 350: '350ms' },
    },
  },
  plugins: [],
}

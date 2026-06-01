import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}', './index.html'],
  theme: {
    extend: {
      colors: {
        // Dark theme (used for activation screen)
        axio: {
          bg: {
            primary: '#0a0e1a',
            secondary: '#0f1329',
            tertiary: '#141938',
            elevated: '#1a2042',
            hover: '#1f264d',
          },
          border: {
            subtle: '#1e2548',
            default: '#2a3362',
            strong: '#3d4a7a',
          },
          text: {
            primary: '#e8ecf4',
            secondary: '#9ba3c2',
            muted: '#6b7394',
            disabled: '#4a5278',
          },
          accent: {
            blue: '#3b82f6',
            'blue-glow': '#2563eb',
            'blue-dim': '#1e40af',
            cyan: '#06b6d4',
            indigo: '#6366f1',
          },
          status: {
            success: '#10b981',
            'success-dim': '#064e3b',
            warning: '#f59e0b',
            'warning-dim': '#78350f',
            error: '#ef4444',
            'error-dim': '#7f1d1d',
            info: '#3b82f6',
            'info-dim': '#1e3a5f',
          },
        },
        // Light workspace theme (used for main app — matching mockup)
        ws: {
          bg: '#f8f9fc',
          surface: '#ffffff',
          'surface-secondary': '#f1f3f9',
          'surface-hover': '#eef0f6',
          sidebar: '#ffffff',
          'sidebar-active': '#eef2ff',
          'sidebar-hover': '#f5f6fa',
          border: '#e5e7f0',
          'border-light': '#eef0f6',
          'text-primary': '#1a1d2e',
          'text-secondary': '#5a5f7d',
          'text-muted': '#8e93ad',
          'text-placeholder': '#b0b5cc',
          'accent-blue': '#2563eb',
          'accent-blue-light': '#dbeafe',
          'accent-blue-bg': '#eff6ff',
          'accent-green': '#059669',
          'accent-green-light': '#d1fae5',
          'accent-green-bg': '#ecfdf5',
          'accent-red': '#dc2626',
          'accent-red-light': '#fee2e2',
          'accent-orange': '#d97706',
          'accent-orange-light': '#fef3c7',
          'accent-purple': '#7c3aed',
          'accent-purple-light': '#ede9fe',
          'accent-cyan': '#0891b2',
          'accent-cyan-light': '#cffafe',
        },
        chart: {
          blue: '#2563eb',
          purple: '#7c3aed',
          cyan: '#0891b2',
          green: '#059669',
          orange: '#d97706',
          red: '#dc2626',
          pink: '#db2777',
          lime: '#65a30d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
        '3xs': ['0.5625rem', { lineHeight: '0.75rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.15)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.15)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 4px 12px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)',
        'panel': '0 1px 4px rgba(0, 0, 0, 0.05)',
        'dropdown': '0 4px 24px rgba(0, 0, 0, 0.08)',
        'sidebar': '1px 0 0 0 #e5e7f0',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.2s ease-out',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        'ticker': 'ticker 60s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'count-up': 'countUp 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' },
        },
        countUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

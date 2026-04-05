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
        // Core Backgrounds
        void: '#080B12',
        carbon: '#0E1420',
        surface: '#131B2E',
        elevated: '#1A2540',

        // Brand
        cobalt: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          dark: '#1D4ED8',
          glow: 'rgba(37,99,235,0.25)',
        },

        // Semantic
        emerald: {
          DEFAULT: '#10B981',
          light: '#34D399',
          glow: 'rgba(16,185,129,0.2)',
        },
        crimson: {
          DEFAULT: '#F43F5E',
          light: '#FB7185',
          glow: 'rgba(244,63,94,0.2)',
        },
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
          glow: 'rgba(245,158,11,0.2)',
        },

        // Text
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },

      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cobalt-glow': 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.15) 0%, transparent 70%)',
        'emerald-glow': 'radial-gradient(ellipse at 100% 100%, rgba(16,185,129,0.1) 0%, transparent 60%)',
        'crimson-glow': 'radial-gradient(ellipse at 0% 100%, rgba(244,63,94,0.1) 0%, transparent 60%)',
      },

      boxShadow: {
        'cobalt': '0 0 20px rgba(37,99,235,0.3), 0 0 60px rgba(37,99,235,0.1)',
        'emerald': '0 0 20px rgba(16,185,129,0.3), 0 0 60px rgba(16,185,129,0.1)',
        'crimson': '0 0 20px rgba(244,63,94,0.3), 0 0 60px rgba(244,63,94,0.1)',
        'amber': '0 0 20px rgba(245,158,11,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
      },

      backdropBlur: {
        xs: '2px',
      },

      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'count-up': 'countUp 1s ease-out forwards',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },

      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}
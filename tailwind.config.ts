import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#050816',
        secondary: '#0B1120',
        blue: '#3B82F6',
        cyan: '#06B6D4',
        purple: '#8B5CF6',
        slateSoft: '#94A3B8'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(59,130,246,0.15), 0 20px 80px rgba(59,130,246,0.15)',
        glass: '0 20px 80px rgba(5, 8, 22, 0.45)'
      },
      backgroundImage: {
        'hero-grid': 'linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)'
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)'],
        body: ['var(--font-plus-jakarta)', 'var(--font-inter)']
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' }
        }
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        marquee: 'marquee 24s linear infinite',
        pulseGlow: 'pulseGlow 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;

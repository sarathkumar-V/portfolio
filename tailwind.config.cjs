/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#050816',
        card: 'rgba(15, 23, 42, 0.65)',
        'card-border': 'rgba(255, 255, 255, 0.08)',
        accent: {
          cyan: '#00D9FF',
          blue: '#3B82F6',
          purple: '#6366F1',
          violet: '#8B5CF6',
          emerald: '#10B981',
          amber: '#F59E0B'
        },
        dark: {
          100: '#1E293B',
          200: '#0F172A',
          300: '#0A0F1D',
          400: '#050816',
          500: '#03050C'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Outfit', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(0, 217, 255, 0.45)',
        'glow-purple': '0 0 25px -5px rgba(99, 102, 241, 0.45)',
        'glow-multi': '0 0 30px -5px rgba(0, 217, 255, 0.3), 0 0 40px -10px rgba(99, 102, 241, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(0, 217, 255, 0.15), transparent 70%), radial-gradient(ellipse at 80% 50%, rgba(99, 102, 241, 0.12), transparent 60%)',
        'grid-pattern': 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        'cyan-purple': 'linear-gradient(135deg, #00D9FF 0%, #6366F1 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'orbit': 'orbit 25s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    }
  },
  plugins: []
}

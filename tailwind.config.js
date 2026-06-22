/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Portfolio palette
        primary: {
          cyan: '#00D9FF',
          purple: '#8B5CF6',
          'deep-purple': '#3b1f6b',
        },
        background: {
          darkest: '#0a0a14',
          dark: '#0f0f23',
          slate: '#1a1a2e',
          card: '#1e1e2e',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#C0C0D0',
          muted: '#808090',
        },
        ui: {
          badge: '#2a2a3e',
          border: '#2a2a3e',
        },
        // Shadcn CSS variable mappings
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        foreground: 'hsl(var(--foreground))',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      backgroundImage: {
        'radial-gradient':
          'radial-gradient(ellipse at center top, #3b1f6b 0%, #1a1a2e 30%, #0f0f23 60%, #0a0a14 100%)',
      },
      boxShadow: {
        'cyan-glow': '0 0 30px rgba(0, 217, 255, 0.6)',
        'cyan-glow-lg': '0 0 40px rgba(0, 217, 255, 0.8)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
};

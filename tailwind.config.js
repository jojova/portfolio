/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary colors
        primary: {
          cyan: '#00D9FF',
          purple: '#8B5CF6',
          'deep-purple': '#3b1f6b',
        },
        // Background colors
        background: {
          darkest: '#0a0a14',
          dark: '#0f0f23',
          slate: '#1a1a2e',
          card: '#1e1e2e',
        },
        // Text colors
        text: {
          primary: '#FFFFFF',
          secondary: '#C0C0D0',
          muted: '#808090',
        },
        // UI elements
        ui: {
          badge: '#2a2a3e',
          border: '#2a2a3e',
        },
      },
      backgroundImage: {
        'radial-gradient':
          'radial-gradient(ellipse at center top, #3b1f6b 0%, #1a1a2e 30%, #0f0f23 60%, #0a0a14 100%)',
      },
      boxShadow: {
        'cyan-glow': '0 0 30px rgba(0, 217, 255, 0.6)',
        'cyan-glow-lg': '0 0 50px rgba(0, 217, 255, 0.8)',
        card: '0 4px 20px rgba(0, 0, 0, 0.5)',
      },
      borderColor: {
        'cyan-glow': '#00D9FF',
      },
    },
  },
  plugins: ['daisyui'],
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: '#00D9FF',
          secondary: '#8B5CF6',
          accent: '#00D9FF',
          neutral: '#1a1a2e',
          'base-100': '#0f0f23',
          'base-200': '#1e1e2e',
          'base-300': '#2a2a3e',
          info: '#00D9FF',
          success: '#00D9FF',
          warning: '#8B5CF6',
          error: '#ff4444',
        },
      },
    ],
  },
};

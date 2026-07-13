// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@ui/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        'primary-hover': '#1D4ED8',
        accent: '#06B6D4',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        background: {
          light: '#F8FAFC',
          dark: '#020617',
        },
        card: {
          light: '#FFFFFF',
          dark: '#0F172A',
        },
        border: '#CBD5E1',
        muted: '#64748B',
      },
      borderRadius: {
        lg: '20px', // Large cards
        md: '14px', // Inputs
        sm: '12px', // Buttons
      },
      boxShadow: {
        soft: '0 4px 12px rgba(0,0,0,0.05)',
      },
    },
  },
  plugins: [],
};

export default config;

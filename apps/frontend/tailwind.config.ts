import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6CC5A1',
          foreground: '#101316',
        },
        secondary: {
          DEFAULT: '#89A8F2',
          foreground: '#101316',
        },
        accent: {
          DEFAULT: '#F5B971',
          foreground: '#101316',
        },
        background: {
          light: '#F7F8FA',
          dark: '#0F1216',
        },
        foreground: {
          light: '#101316',
          dark: '#E7EBF3',
        },
        border: {
          light: '#E2E8F0',
          dark: '#2D3748',
        },
        input: {
          light: '#F7F8FA',
          dark: '#1A202C',
        },
        ring: {
          light: '#6CC5A1',
          dark: '#6CC5A1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config


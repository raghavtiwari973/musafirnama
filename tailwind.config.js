/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#022340',        // Musafir Midnight Navy (exact sampled from logo 'Musafir' & 'M')
          navy: '#082D50',        // Secondary Navy Accent
          orange: '#FE6704',      // Electric Tangerine (exact sampled from logo 'nama' & flight arc)
          'orange-hover': '#E65600',
          'orange-light': '#FFF5EB',
          sky: '#FE6704',         // Primary action accent matches Tangerine Orange
          cyan: '#0284c7',        // Sky travel accent for aviation tags
          sand: '#FFF8F2',        // Warm sunset background tint
          gold: '#FE6704',        // Brand highlight accent
          white: '#ffffff',
        },
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'Arial', 'Helvetica', 'sans-serif'],
        admin: ['var(--font-roboto)', 'Arial', 'Helvetica', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}

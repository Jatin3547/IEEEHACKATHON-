/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,jsx,ts,tsx,mdx}',
    './src/components/**/*.{js,jsx,ts,tsx,mdx}',
    './src/app/**/*.{js,jsx,ts,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#A1D8FF',
          DEFAULT: '#4C9FE5',
          dark: '#2F7ABF'
        },
        cream: '#F7F1E5',
        slate: '#64748B'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(76, 159, 229, 0.15)'
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;


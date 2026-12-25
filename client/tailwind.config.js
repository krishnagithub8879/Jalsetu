// Purpose: Defines the Tailwind content paths and theme configuration.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#123B65',
          secondary: '#168AAD',
          accent: '#48B8A0',
          bg: '#F4F8FB',
          text: '#172B4D',
        },
      },
    },
  },
  plugins: [],
};

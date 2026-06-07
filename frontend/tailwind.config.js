import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: {
          900: '#071118',
          800: '#0b172a',
          700: '#132238',
          600: '#1e2d46',
          500: '#3d5f80',
          400: '#7cc576',
        },
      },
    },
  },
  plugins: [],
};

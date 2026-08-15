/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        uber: [
          '"Uber Move"',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        uberBlack: '#000000',
        uberGray: {
          50: '#F6F6F6',
          100: '#EEEEEE',
          200: '#E2E2E2',
          400: '#9B9B9B',
          600: '#545454',
          800: '#1E1E1E',
        },
        uberGreen: '#276EF1', // uber blue accent used in product surfaces
      },
      borderRadius: {
        uber: '12px',
      },
    },
  },
  plugins: [],
}

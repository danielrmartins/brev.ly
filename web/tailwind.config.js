/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          base: "#2C46B1",
          dark: "#2C4091",
        },
        gray: {
          100: "#F9F9FB",
          200: "#E4E6EC",
          300: "#CDCFD5",
          400: "#74798B",
          500: "#4D505C",
          600: "#1F2025",
        },
        white: "#FFFFFF",
        danger: "#B12C4D",
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
      },
      fontSize: {
        xl: ['24px', { lineHeight: '32px', fontWeight: '700' }],
        lg: ['18px', { lineHeight: '24px', fontWeight: '700' }],
        md: ['14px', { lineHeight: '18px', fontWeight: '600' }], 
        sm: ['12px', { lineHeight: '16px', fontWeight: '400' }], 
        xs: ['10px', { lineHeight: '14px', textTransform: 'uppercase', fontWeight: '400' }],
      },
      fontWeight: {
        regular: '400',
        semiBold: '600',
        bold: '700',
      },
       keyframes: {
    enter: {
      '0%': { opacity: 0, transform: 'translateY(-10px)' },
      '100%': { opacity: 1, transform: 'translateY(0)' },
    },
    leave: {
      '0%': { opacity: 1, transform: 'translateY(0)' },
      '100%': { opacity: 0, transform: 'translateY(-10px)' },
    },
  },
  animation: {
    enter: 'enter 0.25s ease-out',
    leave: 'leave 0.2s ease-in forwards',
  },
  },
  plugins: [],
}
}


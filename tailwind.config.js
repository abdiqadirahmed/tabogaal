/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ['"Inter"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      keyframes: {
        'word-appear': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'pulse-glow': {
          '0%': { transform: 'scale(0.5)', opacity: 0.6 },
          '50%': { transform: 'scale(2)', opacity: 0.1 },
          '100%': { transform: 'scale(4)', opacity: 0 },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(-20px) translateX(10px)' },
          '50%': { transform: 'translateY(15px) translateX(-10px)' },
          '75%': { transform: 'translateY(-10px) translateX(5px)' },
        },
        'fade-line': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'fade-dot': { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
      },
      animation: {
        'word-appear': 'word-appear 0.8s ease-out forwards',
        'pulse-glow': 'pulse-glow 1s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        'fade-line': 'fade-line 1s ease forwards',
        'fade-dot': 'fade-dot 0.8s ease forwards',
      },
    },
  },
  plugins: [],
};

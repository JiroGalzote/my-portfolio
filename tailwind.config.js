/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // Must include App.jsx and Shadcn components
  ],
  theme: {
    extend: {
      animation: {
        'slide-in-up': 'slideInUp 1s ease-out',
      },
      keyframes: {
        slideInUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
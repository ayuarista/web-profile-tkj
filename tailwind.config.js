/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        secondary: "#AEE2FF",
        birumuda: "#3b82f6",
        hitam: "#3333",
      },
      fontFamily: {
        Poppins: "Poppins, sans-serif",
        Koulen: "Koulen, sans-serif",
        Logo: "Caesar Dressing, sans-serif",
      },
      keyframes: {
        customPing: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '75%': { transform: 'scale(1.1)', opacity: '0' },
          '100%': { transform: 'scale(1.1)', opacity: '0' },
        },
        slowRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        slideInFromLeft: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInFromRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'custom-ping': 'customPing 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
        'slow-rotate': 'slowRotate 10s linear infinite',
        'slide-in-from-left': 'slideInFromLeft 0.5s ease-out',
        'slide-in-from-right': 'slideInFromRight 0.5s ease-out',
        'fade-in': 'fadeIn 0.7s ease-in-out',
      },
    },
  },
  plugins: [],
};

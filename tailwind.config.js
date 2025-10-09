/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/*.{html,js}",
    "./theme/**/*.{js,ts,jsx,tsx,html,twig}",
    "./theme/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "10px",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        custom: {
          100: "rgba(116, 37, 46, 1)",
          200: "rgba(102, 102, 102, 1)",
          300: "rgba(193, 124, 113, 1)",
          400: "rgba(247, 239, 237, 1)",
          500: "rgba(160, 44, 62, 1)",
          600: "rgba(249, 236, 237, 1)",
          700: "rgba(255, 250, 249, 1)",
          800: "rgba(255, 248, 247, 1)",
        },
      },
      fontSize: {
        "icon-lg": "33px",
        xxs: "11px",
        xxxs: "8px",
        "title-size": "42px",
        "22px": "22px",
      },
    },
  },
  plugins: [],
};

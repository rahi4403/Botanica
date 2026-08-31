/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}", "./src/**/*.{html,js}"],
  theme: {
    screens: {
      sm: "340px",
      md: "540px",
      lg: "768px",
      xl: "1180px",
    },
    extend: {},
    keyframes: {
      move: {
        "50%": { transform: "translateY(-1rem)" },
      },
      rotate: {
        "0%": { transform: "rotate(0deg)" },
        "100%": { transform: "rotate(360deg)" },
      },
      scaleup: {
        "0%": { transform: "scale(0.8)" },
        "50%": { transform: "scale(1.2)" },
        "100%": { transform: "scale(0.8)" },
      }
    },
    animation: {
      movingY: "move 3s linear infinite",
      rotating:"rotate 15s linear infinite",
      scalingup:"scaleup 3s linear infinite",
    },
    fontFamily: {
      caacupe: ["'Caacupe One'", "sans-serif"],
      mulish: ["'Mulish'", "sans-serif"],
      lato: ["Lato", "sans-serif"],
      Lobster: ["Lobster", "sans-serif"],
      "Playfair-Display": ["Playfair Display", "serif"],
    },
    container: {
      center: true,
      padding: {
        default: "12px",
        md: "32px",
      },
    },
  },
  plugins: [],
};

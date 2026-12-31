/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf5fd",
          100: "#d5e6fd",
          200: "#b3d4fc",
          350: "#77aefa",
          600: "#1d64f2",
          700: "#1a56db",
          800: "#1e429f",
          900: "#0b1a3e",
          950: "#070d1e",
        },
        gold: "#eab308"
      },
      boxShadow: {
        soft: "0 18px 40px rgba(11, 26, 62, 0.08)"
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"]
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};

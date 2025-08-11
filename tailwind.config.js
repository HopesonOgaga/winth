/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bgDark: "#0D1117", // Dark background
        cardDark: "#161B22", // Card background
        greenPos: "#00C853", // Positive
        redNeg: "#FF5252", // Negative
        grayNeutral: "#9CA3AF", // Neutral
        blueAccent: "#3B82F6", // Accent
        textWhite: "#F9FAFB", // Main text
      },
    },
  },
  plugins: [],
};

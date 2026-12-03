/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        mono: ["DM Mono", "monospace"]
      },
      colors: {
        ink: "#0b0d10",
        panel: "#14171c",
        line: "#262b32",
        acid: "#c7f36b"
      },
      boxShadow: {
        glow: "0 0 80px rgba(199, 243, 107, .10)"
      }
    }
  },
  plugins: []
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1E1B4B", brand: "#5B5BD6", brand2: "#4338CA", rose: "#E879A8",
        blush: "#FDEAF3", lilac: "#EEEAFD", paper: "#FBF9FF", line: "#E7E2F5", muted: "#5E5A7E",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

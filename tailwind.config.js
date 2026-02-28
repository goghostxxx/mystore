/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}" // scan all your React files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
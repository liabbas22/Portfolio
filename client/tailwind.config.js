/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Look in all React component files
  ],
  theme: {
    extend: {
      colors: {
        primary: "#facc15",
        dark: "#1f1f1f",
      },
    },
  },
  plugins: [],
}

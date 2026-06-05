/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'project404-teal': '#008796',
        'project404-navy': '#0f2c4a',
      }
    },
  },
  plugins: [],
}

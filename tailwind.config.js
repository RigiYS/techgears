/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#33A1E0',
        'text-primary': '#FAFAFA',
      }
    },
  },
  plugins: [],
}
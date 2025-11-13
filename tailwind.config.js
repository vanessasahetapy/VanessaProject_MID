/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pinky: '#f472b6',
        dark: '#0a0a0a',
      },
    },
  },
  plugins: [],
}

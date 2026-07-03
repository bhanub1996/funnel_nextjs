/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'clinic-blue': '#0f172a',
        'clinic-light': '#f1f5f9',
        'clinic-accent': '#0ea5e9',
      }
    },
  },
  plugins: [],
}

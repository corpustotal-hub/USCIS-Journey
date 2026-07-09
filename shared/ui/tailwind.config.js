/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "../../frontend/src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0F172A',   // Slate 900
          secondary: '#475569', // Slate 600
          accent: '#0284C7',    // Sky 600
          success: '#16A34A',   // Green 600
          warning: '#CA8A04',   // Yellow 600
          danger: '#DC2626',    // Red 600
          surface: '#F8FAFC',   // Slate 50
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef2ff",
          200: "#c7d2fe",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca"
        },
        accent: {
          500: "#38bdf8",
          600: "#0ea5e9",
          700: "#0284c7"
        },
        surface: {
          950: "#050816",
          900: "#0b1220",
          800: "#0f172a",
          700: "#1e293b"
        }
      }
    }
  },
  plugins: []
};

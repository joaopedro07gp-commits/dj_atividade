/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#d0bcff",
        "secondary": "#4cd7f6",
        "tertiary": "#ffafd3",
        "tertiary-container": "#e364a7",
        "surface": "#0b1326",
        "background": "#0b1326",
        "surface-container": "#171f33",
        "surface-container-low": "#131b2e",
        "surface-container-high": "#222a3d",
        "surface-container-highest": "#2d3449",
        "surface-container-lowest": "#060e20",
        "on-surface": "#dae2fd",
        "on-surface-variant": "#cbc3d7",
        "outline": "#958ea0",
        "outline-variant": "#494454",
        "inverse-primary": "#6d3bd7",
        "primary-container": "#a078ff",
        "on-primary-container": "#340080",
        "secondary-container": "#03b5d3",
        "on-secondary-container": "#00424e",
      },
      fontFamily: {
        "montserrat": ["Montserrat", "sans-serif"],
        "inter": ["Inter", "sans-serif"],
      },
      spacing: {
        "gutter": "16px",
        "container-padding": "24px",
        "stack-sm": "8px",
        "stack-md": "16px",
        "stack-lg": "32px",
      }
    },
  },
  plugins: [],
}

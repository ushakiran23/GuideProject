/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00f5ff',
        'neon-green': '#00ff88',
        'neon-purple': '#bf00ff',
        'dark-bg': '#0a0a0f',
        'card-bg': '#12121a',
      }
    },
  },
  plugins: [],
}


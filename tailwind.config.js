/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.stories.{js,jsx,ts,tsx}", // Para stories en src
    "./.storybook/**/*.{js,jsx,ts,tsx}"   // Para archivos de storybook
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  corePlugins: {
    // Ensure all core plugins are available for the library
    preflight: false, // Disable preflight to avoid conflicts with host app
  },
}

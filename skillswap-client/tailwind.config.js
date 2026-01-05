/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Ensures Tailwind scans all your files
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",     // Tailwind blue-500
        secondary: "#9333ea",   // Tailwind purple-600
        dark: "#0f172a",        // Slate-900 for text
        light: "#f1f5f9",       // Slate-100 for background
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      animation: {
        fade: "fadeIn 1s ease-in-out",
        slideUp: "slideUp 0.6s ease-out",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": {
            transform: "translateY(20px)",
            opacity: "0",
          },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
          },
        },
        float: {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
      },
      boxShadow: {
        glass: "0 8px 20px rgba(0, 0, 0, 0.1)",
      },
      backdropBlur: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
      },
    },
  },
  plugins: [],
}

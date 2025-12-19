/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6B4EFF",
        secondary: "#9D7FFF",
        accent: "#FF6B9D",
        surface: "rgba(255, 255, 255, 0.08)",
        background: "#0F0A1E",
        success: "#4FFFB0",
        warning: "#FFB84D",
        error: "#FF4D6B",
        info: "#4D9FFF"
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "sparkle": "sparkle 1.5s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotateX(5deg) rotateY(-5deg)" },
          "50%": { transform: "translateY(-20px) rotateX(-5deg) rotateY(5deg)" }
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(107, 78, 255, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(107, 78, 255, 0.8)" }
        },
        sparkle: {
          "0%, 100%": { transform: "scale(1) rotate(0deg)", opacity: "0.8" },
          "50%": { transform: "scale(1.2) rotate(180deg)", opacity: "1" }
        }
      },
      backdropBlur: {
        xs: "2px"
      }
    },
  },
  plugins: [],
}
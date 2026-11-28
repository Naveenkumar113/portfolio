/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: {
          DEFAULT: "#0A0A0A",
          muted: "#121212",
          card: "#0D0D0D",
        },
        border: {
          subtle: "#1F1F1F",
          glow: "#331606",
          accent: "#f6570a",
        },
        accent: {
          DEFAULT: "#f6570a",
          hover: "#ff6a24",
          light: "#ff874d",
          dark: "#c44102",
          glow: "rgba(246, 87, 10, 0.25)",
          glowLg: "rgba(246, 87, 10, 0.45)",
        },
        text: {
          primary: "#FFFFFF",
          muted: "#A1A1AA",
          dim: "#71717A",
        }
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "'Plus Jakarta Sans'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        'orange-glow': '0 0 25px rgba(246, 87, 10, 0.25)',
        'orange-glow-lg': '0 0 50px rgba(246, 87, 10, 0.4)',
        'card-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-1.5deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}

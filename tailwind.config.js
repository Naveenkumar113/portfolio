/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: {
          DEFAULT: "#0A0A0A",
          elevated: "#111111",
          muted: "#141416",
          card: "#0D0D0D",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.12)",
          subtle: "#1F1F1F",
          strong: "rgba(255, 255, 255, 0.2)",
        },
        accent: {
          DEFAULT: "var(--accent-color, #f6570a)",
          hover: "#ff6a24",
          ink: "var(--accent-ink, #090401)",
          glow: "var(--accent-glow, rgba(246, 87, 10, 0.35))",
        },
        text: {
          primary: "#FFFFFF",
          muted: "#A1A1AA",
          dim: "#71717A",
        }
      },
      fontFamily: {
        poster: ["'Archivo'", "sans-serif"],
        heading: ["'Archivo'", "'Space Grotesk'", "sans-serif"],
        sans: ["'Figtree'", "'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        'accent-glow': '0 0 25px var(--accent-glow, rgba(246, 87, 10, 0.35))',
        'accent-glow-lg': '0 0 50px var(--accent-glow, rgba(246, 87, 10, 0.45))',
        'card-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'marching-ants': 'marchingAnts 1s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        marchingAnts: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '12' },
        }
      }
    },
  },
  plugins: [],
};

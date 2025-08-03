import type { Config } from "tailwindcss";

export default {
  content: [
  "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],


  theme: {
    extend: {
      colors: {
        // CosmicTime Brand Colors - Updated per mission briefing
        "space-black": "#000000",
        "nasa-white": "#FFFFFF",
        "electric-blue": "#00D4FF",
        "titanium-silver": "#8B9DC3",
        "warning-orange": "#FF6B35",
        "plasma-purple": "#8A2BE2",
        // Additional cosmic colors
        "deep-space": "#0D0D19", // Updated primary dark
        "nebula-blue": "#1E3A8A",
        "cosmic-gray": "#374151",
        "star-glow": "#F3F4F6",
        // Mission briefing colors
        "mission-pink": "#FF4081",
        "cosmic-cyan": "#00C8FF"
      },
      fontFamily: {
        // Updated font stack per mission briefing
        space: ["Space Mono", "monospace"],
        orbitron: ["Orbitron", "sans-serif"], // For headlines & buttons
        inter: ["Inter", "sans-serif"],
        futura: ["Futura", "Montserrat", "sans-serif"], // Futuristic geometric
        cinzel: ["Cinzel", "EB Garamond", "serif"] // Premium serif for body text
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        orbit: "orbit 20s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "parallax-slow": "parallax 60s linear infinite",
        "metallic-shine": "metallicShine 3s ease-in-out infinite",
        "mission-pulse": "missionPulse 2s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        glow: {
          "0%": {
            boxShadow: "0 0 5px #00D4FF, 0 0 10px #00D4FF, 0 0 15px #00D4FF"
          },
          "100%": {
            boxShadow: "0 0 10px #00D4FF, 0 0 20px #00D4FF, 0 0 30px #00D4FF"
          }
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(100px) rotate(0deg)" },
          "100%": {
            transform: "rotate(360deg) translateX(100px) rotate(-360deg)"
          }
        },
        parallax: {
          "0%": { transform: "translateX(0) translateY(0)" },
          "100%": { transform: "translateX(-50px) translateY(-30px)" }
        },
        metallicShine: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" }
        },
        missionPulse: {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(0, 212, 255, 0.4)",
            transform: "scale(1)"
          },
          "50%": {
            boxShadow: "0 0 40px rgba(0, 212, 255, 0.8)",
            transform: "scale(1.02)"
          }
        }
      },
      backdropBlur: {
        xs: "2px"
      },
      boxShadow: {
        cosmic: "0 0 20px rgba(0, 212, 255, 0.3)",
        plasma: "0 0 20px rgba(138, 43, 226, 0.3)",
        "glow-sm": "0 0 10px rgba(0, 212, 255, 0.5)",
        "glow-md": "0 0 20px rgba(0, 212, 255, 0.5)",
        "glow-lg": "0 0 30px rgba(0, 212, 255, 0.5)",
        metallic:
        "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        certificate:
        "0 20px 60px rgba(0, 0, 0, 0.4), 0 8px 20px rgba(0, 0, 0, 0.2)"
      },
      backgroundImage: {
        "space-gradient":
        "linear-gradient(135deg, #0D0D19 0%, #1E3A8A 50%, #8A2BE2 100%)",
        "cosmic-gradient":
        "radial-gradient(ellipse at center, #8A2BE2 0%, #00D4FF 50%, #0D0D19 100%)",
        "metallic-gradient":
        "linear-gradient(145deg, #2a2a3e 0%, #1a1a2e 50%, #16213e 100%)",
        "certificate-metal":
        "linear-gradient(145deg, #4a5568 0%, #2d3748 50%, #1a202c 100%)",
        "shine-effect":
        "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)"
      }
    }
  },
  plugins: []
} satisfies Config;
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-150%)" },
          "100%": { transform: "translateX(250%)" }
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        "fade-in-up": "fadeInUp 0.7s ease-out forwards",
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 1.6s ease-in-out",
        gradient: "gradientShift 8s ease infinite"
      },
      colors: {
        "accent-indigo": "#6366f1",
        "accent-purple": "#a855f7"
      },
      boxShadow: {
        glow: "0 16px 36px rgba(99, 102, 241, 0.26)"
      }
    }
  },
  plugins: []
};

export default config;

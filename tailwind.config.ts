import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F4EBDD",
          soft: "#FAF5ED",
        },
        sand: {
          DEFAULT: "#E3D3BD",
          deep: "#D4BEA0",
        },
        peach: {
          DEFAULT: "#D98F6B",
          soft: "#E7AC8F",
        },
        cocoa: {
          DEFAULT: "#3A2A22",
          deep: "#281C16",
          muted: "#5E493E",
        },
        rose: {
          DEFAULT: "#C9807A",
          soft: "#DFAAA5",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "DM Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass:
          "0 12px 40px -12px rgba(58, 42, 34, 0.14), inset 0 1px 1px rgba(255, 255, 255, 0.45)",
        "glass-dark":
          "0 20px 50px -15px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(244, 235, 221, 0.16)",
        lens: "0 0 0 1px rgba(255, 255, 255, 0.45), 0 24px 60px rgba(58, 42, 34, 0.22), inset 0 2px 18px rgba(255, 255, 255, 0.3)",
      },
      backgroundImage: {
        "dermis-glow":
          "radial-gradient(circle at 50% 45%, rgba(217, 143, 107, 0.18) 0%, rgba(58, 42, 34, 0) 68%)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bodega: {
          cream: "#fdf6e3",
          sun: "#f4a261",
          tomato: "#e76f51",
          ink: "#1d1b1a",
          mint: "#a8dadc",
          night: "#264653",
        },
      },
      fontFamily: {
        display: ["ui-serif", "Georgia", "serif"],
        body: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        sticker: "4px 4px 0 0 rgba(29,27,26,1)",
      },
    },
  },
  plugins: [],
};

export default config;

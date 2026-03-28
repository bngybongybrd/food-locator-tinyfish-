import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#101828",
        parchment: "#f5f1e8",
        umber: "#6b4e3d",
        cedar: "#8c5e45",
        saffron: "#d79b49",
        moss: "#516249",
        blush: "#d97f70",
        mist: "#d7d3cc"
      },
      boxShadow: {
        panel: "0 24px 60px rgba(16, 24, 40, 0.08)"
      },
      fontFamily: {
        display: [
          "\"Iowan Old Style\"",
          "\"Palatino Linotype\"",
          "\"Book Antiqua\"",
          "Georgia",
          "serif"
        ],
        body: [
          "\"Avenir Next\"",
          "\"Segoe UI\"",
          "\"Helvetica Neue\"",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;

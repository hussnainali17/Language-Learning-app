/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
    "./screens/**/*.{js,jsx,ts,tsx,mdx}",
    "./**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lingua: {
          purple: "#6C4EF5",
          deep: "#5B3BF6",
          blue: "#4D8BFF",
          green: "#21C16B",
        },
        semantic: {
          success: "#21C16B",
          warning: "#FFC800",
          streak: "#FF8A00",
          error: "#FF4D4F",
          info: "#4D8BFF",
        },
        neutral: {
          text: "#0D132B",
          muted: "#6B7280",
          border: "#E5E7EB",
          surface: "#F6F7FB",
          background: "#FFFFFF",
        },
      },
      fontFamily: {
        poppins: ["Poppins", "system-ui", "sans-serif"],
      },
      fontSize: {
        h1: ["32px", { lineHeight: "40px" }],
        h2: ["24px", { lineHeight: "32px" }],
        h3: ["20px", { lineHeight: "28px" }],
        h4: ["16px", { lineHeight: "24px" }],
        "body-lg": ["16px", { lineHeight: "28px" }],
        "body-md": ["14px", { lineHeight: "20px" }],
        "body-sm": ["13px", { lineHeight: "18px" }],
        caption: ["11px", { lineHeight: "16px" }],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 6px 20px rgba(13,19,43,0.06)",
      },
    },
  },
  plugins: [],
};

module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#f7f7f7",
          surface: "#ffffff",
          border: "#e5e7eb",
          primary: "#7cb342",
          "primary-strong": "#689f38",
          text: "#111111",
          muted: "#6b7280",
        },
      },
      boxShadow: {
        card: "0 8px 18px rgba(0, 0, 0, 0.06)",
        cardHover: "0 14px 28px rgba(0, 0, 0, 0.12)",
      },
    },
  },
  plugins: [],
};
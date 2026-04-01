module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        streamRed: "#e50914",
        streamBody: "#090809",
        streamMuted: "#d1d0cf"
      },
      fontFamily: {
        sans: ["Roboto", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(0, 0, 0, 0.45)",
        card: "0 20px 40px rgba(0, 0, 0, 0.38)"
      }
    }
  }
};

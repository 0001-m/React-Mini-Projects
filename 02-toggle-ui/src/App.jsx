import { useState } from "react";
import "./index.css";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const containerStyle = {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: isDark ? "#111111" : "#ffffff",
    color: isDark ? "#ffffff" : "#111111",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    marginTop: "1rem",
    padding: "0.6rem 1.2rem",
    fontSize: "1rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: isDark ? "#ffffff" : "#111111",
    color: isDark ? "#111111" : "#ffffff",
    transition: "all 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <h1>Toggle UI Practice</h1>
      <button
        onClick={() => setIsDark(prev => !prev)}
        style={buttonStyle}
      >
        {isDark ? "Enable Light Mode" : "Enable Dark Mode"}
      </button>
    </div>
  );
}
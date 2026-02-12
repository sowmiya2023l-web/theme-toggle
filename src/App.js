import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function App() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const appStyle = {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: darkMode ? "#222" : "#f4f4f4",
    color: darkMode ? "white" : "black",
  };

  return (
    <div style={appStyle}>
      <h1>Theme Toggle App</h1>
      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Switch to {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default App;

import React from "react";
import { ThemeProvider } from "./theme/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <div className="content">
        <h1> Theme Switcher</h1>
        <ThemeToggle />
        <p>This text and the full body background change with theme.</p>
      </div>
    </ThemeProvider>
  );
}

export default App;

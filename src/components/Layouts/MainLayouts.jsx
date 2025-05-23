// MainLayouts.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../pages/Navbar";
import { Outlet } from "react-router";
import Footer from "../pages/Footer";

const MainLayouts = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((curr) => (curr === "light" ? "dark" : "light"));
  };

  const themeStyles = {
    backgroundColor: theme === "light" ? "#fff" : "#121212",
    color: theme === "light" ? "#111" : "#eee",
    minHeight: "100vh",
    transition: "all 0.3s ease",
  };

  return (
    <div style={themeStyles}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayouts;

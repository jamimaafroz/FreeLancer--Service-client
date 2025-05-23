import React, { useState, useEffect } from "react";
import Banner from "./Banner";
import PopularCategories from "./PopularCategories";
import HowItWorks from "./HowItWorks";
import Featured from "./Featured";

const Home = () => {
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

  const lightStyle = {
    backgroundColor: "#fff",
    color: "#111",
    minHeight: "100vh",
    transition: "all 0.3s ease",
  };

  const darkStyle = {
    backgroundColor: "#121212",
    color: "#eee",
    minHeight: "100vh",
    transition: "all 0.3s ease",
  };

  return (
    <div style={theme === "light" ? lightStyle : darkStyle}>
      <header className="max-w-7xl mx-auto p-4 flex justify-end">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded"
          style={{
            backgroundColor: theme === "light" ? "#333" : "#eee",
            color: theme === "light" ? "#fff" : "#111",
            cursor: "pointer",
            border: "none",
          }}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </header>

      <Banner />
      <PopularCategories />
      <Featured />
      <HowItWorks />
    </div>
  );
};

export default Home;

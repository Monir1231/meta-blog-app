import React, { useState } from "react";
import { Outlet } from "react-router";
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ThemeContaxt from "./context/ThemeContext";
import { BlogProvider } from "./context/BlogContext";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <>
   
        <ThemeContaxt value={{ darkMode, setDarkMode }}>
        <BlogProvider>
          <Navbar />
          <main className={`${darkMode ? "dark:bg-gray-900 text-white" : ""}`}>
            <Outlet />
          </main>
          <Footer />
        </BlogProvider>
      </ThemeContaxt>
      <SpeedInsights/>
    
    </>
  );
};

export default App;

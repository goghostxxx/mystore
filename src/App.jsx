import React, { Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { routesConfig } from "./routes/routesConfig";
import { ShopProvider } from "./context/ShopContext";

function App() {
  // Apply dark mode on initial load
  useEffect(() => {
    const savedDark = localStorage.getItem("darkMode");
    if (savedDark && JSON.parse(savedDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <ShopProvider>
    <div className="app bg-white text-black dark:bg-gray-900 dark:text-white">
        <Navbar />

        <Suspense fallback={<div className="p-4 text-center">Loading...</div>}>
          <Routes>
            {routesConfig.map((route) => (
              <Route key={route.path} path={route.path} element={route.element} />
            ))}
          </Routes>
        </Suspense>

        <Footer />
      </div>
    </ShopProvider>
  );
}

export default App;
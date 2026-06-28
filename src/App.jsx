import React, { useEffect, useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="bg-slate-100 dark:bg-slate-900 transition min-h-screen">
      <div className="flex flex-col gap-3 justify-center items-center h-screen">
        <Card />
        <div className="flex items-center gap-5">
          <p className="text-slate-800 dark:text-slate-200">Select theme: </p>
          <button
            className="bg-slate-200 text-slate-800 dark:bg-slate-800 block dark:text-slate-200 px-6 py-2 font-medium rounded-full cursor-pointer hover:opacity-85 active:scale-95 transition outline-offset-2 focus:outline-dashed"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;

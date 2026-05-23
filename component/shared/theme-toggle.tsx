"use client";

import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Determine the initial theme status after mounting to avoid server/client hydration mismatch
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    const nextTheme = isDark ? "dark" : "light";
    
    // Save selection in localStorage
    localStorage.theme = nextTheme;
    setTheme(nextTheme);
  };

  // Render a placeholder matching the size to prevent layout shifts and hydration errors
  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-full bg-transparent flex items-center justify-center">
        <span className="w-5 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative w-9 h-9 flex items-center justify-center text-zinc-600 hover:text-orange-500 dark:text-zinc-300 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-all duration-300 focus:outline-none"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-label="Toggle Theme"
    >
      <div className="relative w-5 h-5">
        <Sun 
          className={`absolute inset-0 w-5 h-5 transition-transform duration-500 ease-in-out ${
            theme === "dark" 
              ? "rotate-90 scale-0 opacity-0" 
              : "rotate-0 scale-100 opacity-100"
          }`} 
        />
        <Moon 
          className={`absolute inset-0 w-5 h-5 transition-transform duration-500 ease-in-out ${
            theme === "dark" 
              ? "rotate-0 scale-100 opacity-100" 
              : "-rotate-90 scale-0 opacity-0"
          }`} 
        />
      </div>
    </button>
  );
}

"use client";

import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);

export function ThemeProvider({ initTheme, children }: { initTheme: Theme; children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initTheme || "dark");

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", theme === "dark");
    Cookies.set("theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

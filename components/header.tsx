"use client";

import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { useTheme } from "@/hooks/use-theme";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return (
    <header className="sticky top-0 left-0 z-10 h-(--header-height) w-full border-b border-black bg-white dark:border-white dark:bg-neutral-950">
        <div className="max-w-6xl mx-auto flex justify-between items-center h-full px-2 sm:px-4">

      <h1 className="text-xl font-sans font-bold">nflnsr</h1>
      <Button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {theme === "light" ? "Light Mode" : "Dark Mode"}
      </Button>
        </div>
    </header>
  );
}

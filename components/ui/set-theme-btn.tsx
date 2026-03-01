"use client";

import { Button } from "./button";
import { useTheme } from "@/hooks/use-theme";
import { MoonStar, Sun } from "lucide-react";

export function SetThemeBtn() {
  const { theme, setTheme } = useTheme();
  return (
    <>
      {theme === "light" ? (
        <Button
          size="fit"
          className="hover:animate-spin"
          onClick={() => setTheme("dark")}
        >
          <Sun size={80} className="size-6 text-black dark:text-white" />
        </Button>
      ) : (
        <Button
          size="fit"
          className="hover:animate-bounce"
          onClick={() => setTheme("light")}
        >
          <MoonStar size={80} className="size-6 text-black dark:text-white" />
        </Button>
      )}
    </>
  );
}

"use client";

import { useEffect, useState } from "react";

export function MainContent({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);
    }, 700);
  }, []);

  if (!isMounted)
    return (
      <div className="flex min-h-[calc(100vh-var(--header-height))] items-center justify-center bg-white dark:bg-neutral-950">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-2">
            <span className="h-3 w-3 animate-bounce rounded-full bg-black [animation-delay:-0.3s] dark:bg-white" />
            <span className="h-3 w-3 animate-bounce rounded-full bg-black [animation-delay:-0.15s] dark:bg-white" />
            <span className="h-3 w-3 animate-bounce rounded-full bg-black dark:bg-white" />
          </div>
          <p className="text-sm font-medium tracking-widest text-black uppercase dark:text-white">
            Loading...
          </p>
        </div>
      </div>
    );

  return <>{children}</>;
}

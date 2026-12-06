"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useIsomorphicLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("foxmart-theme");
      const isDark = saved === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      setDark(isDark);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("foxmart-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-stone-100/80 text-stone-700 transition hover:border-stone-300 hover:text-stone-950 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/15 dark:hover:text-white"
    >
      {dark ? (
        <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

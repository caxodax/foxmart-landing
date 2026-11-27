"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollTopFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Volver arriba"
      className="bg-gradient-fox fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-xl shadow-orange-500/30 transition hover:scale-105"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

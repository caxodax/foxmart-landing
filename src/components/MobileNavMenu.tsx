"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#problema", label: "Problema" },
  { href: "#capturas", label: "Capturas" },
  { href: "#modulos", label: "Módulos" },
  { href: "#industrias", label: "Rubros" },
  { href: "#cotizar", label: "Cotizar" },
  { href: "#faq", label: "Preguntas" },
] as const;

export function MobileNavMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú de navegación"}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-stone-100/80 text-stone-700 transition hover:bg-stone-200/70 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/15"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {open && (
        <nav
          aria-label="Navegación móvil"
          className="absolute right-0 top-11 z-50 w-48 rounded-xl border border-stone-200 bg-white p-1.5 shadow-xl dark:border-white/15 dark:bg-[#141416]"
        >
          <ul className="space-y-0.5 text-sm font-medium text-stone-700 dark:text-stone-200">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 transition hover:bg-stone-100 hover:text-stone-950 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#problema", label: "Problema" },
  { href: "#capturas", label: "Capturas" },
  { href: "#modulos", label: "Cómo funciona" },
  { href: "#faq", label: "Dudas" },
  { href: "#cotizar", label: "Cotizar" },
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
    <div className="relative md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú de navegación"}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15"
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
          className="absolute right-0 top-12 z-50 w-52 rounded-2xl border border-white/15 bg-[#12121a]/95 p-2 shadow-2xl backdrop-blur-xl"
        >
          <ul className="space-y-1 text-xs font-medium text-slate-200">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 transition hover:bg-white/10 hover:text-white"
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

"use client";

import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";

interface ScreenshotItem {
  src: string;
  title: string;
  tag: string;
  caption: string;
  urlBar: string;
}

const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: "/screenshots/storefront-food.png",
    title: "Tienda Online Multi-sucursal + Tasa BCV",
    tag: "Storefront PWA",
    caption:
      "Selector de sucursal en vivo, catálogo por categorías y doble precio automático en USD y Bs.",
    urlBar: "foxmart.app/t/garagechilling53",
  },
  {
    src: "/screenshots/customizer-modal.png",
    title: "Personalizador de Platos y Combos",
    tag: "Food Service",
    caption:
      "Grupos de contornos obligatorios (0/3), toppings adicionales y notas directas para cocina.",
    urlBar: "foxmart.app/personalizar-platillo",
  },
  {
    src: "/screenshots/storefront-retail.png",
    title: "Adaptable a tu Marca y Rubro",
    tag: "Retail & Bodegones",
    caption:
      "Cada negocio tiene su propia identidad visual, colores, WhatsApp directo y vitrina PWA.",
    urlBar: "foxmart.app/t/shopmarket",
  },
  {
    src: "/screenshots/order-tracker.png",
    title: "Rastreo de Pedidos en Vivo",
    tag: "Experiencia Cliente",
    caption:
      "Tus clientes consultan el estado de su orden con código, cédula o teléfono sin saturar tu chat.",
    urlBar: "foxmart.app/rastrear-pedido",
  },
];

export function RealScreenshotsGallery() {
  const [active, setActive] = useState<ScreenshotItem | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {SCREENSHOTS.map((shot) => (
          <article
            key={shot.src}
            className="group overflow-hidden rounded-3xl border border-[#7732f5]/15 bg-white shadow-[0_18px_48px_rgba(40,40,50,0.07)] transition hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(119,50,245,0.14)]"
          >
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 truncate text-[11px] font-medium text-slate-400">
                  {shot.urlBar}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActive(shot)}
                className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-[#7732f5] hover:text-white hover:ring-[#7732f5]"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                Ampliar
              </button>
            </div>

            {/* Real App Screenshot */}
            <button
              type="button"
              onClick={() => setActive(shot)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-900 text-left"
              aria-label={`Ampliar captura: ${shot.title}`}
            >
              <img
                src={shot.src}
                alt={shot.title}
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
              />
            </button>

            <div className="p-5">
              <span className="inline-block rounded-full bg-[#f5f2ff] px-2.5 py-0.5 text-[11px] font-bold text-[#7732f5]">
                {shot.tag}
              </span>
              <h3 className="mt-2 text-base font-bold text-[#282832]">
                {shot.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#616379]">
                {shot.caption}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b0f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-white">{active.title}</p>
                <p className="text-xs text-slate-400">{active.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Cerrar vista ampliada"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-black p-2">
              <img
                src={active.src}
                alt={active.title}
                className="mx-auto w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

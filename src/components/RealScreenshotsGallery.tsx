"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

interface ScreenshotItem {
  src: string;
  shortLabel: string;
  title: string;
  tag: string;
  caption: string;
  urlBar: string;
}

const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: "/screenshots/storefront-food.png",
    shortLabel: "Menú Digital",
    title: "Menú Digital + Precios USD y BCV",
    tag: "Storefront PWA",
    caption:
      "Catálogo rápido por categorías con doble precio automático en USD y Bs. (BCV) y personalización directa.",
    urlBar: "foxmart.app/t/machatexmex",
  },
  {
    src: "/screenshots/customizer-modal.png",
    shortLabel: "Personalizador",
    title: "Personalizador de Platos y Combos",
    tag: "Food Service",
    caption:
      "Variantes obligatorias por tamaño o cobertura, salsas y extras pagados, notas para cocina y total automático en USD y Bs.",
    urlBar: "foxmart.app/t/machatexmex",
  },
  {
    src: "/screenshots/storefront-retail.png",
    shortLabel: "Modo Retail",
    title: "Adaptable a tu Marca y Catálogo",
    tag: "Retail & Hogar",
    caption:
      "Home Deluxe 2026 operando con catálogo real, fotos de producto y precios en USD y Bs. (tasa BCV).",
    urlBar: "foxmart.app/t/homedeluxe2026",
  },
  {
    src: "/screenshots/order-tracker.png",
    shortLabel: "Rastreo en Vivo",
    title: "Rastreo de Pedidos en Vivo",
    tag: "Experiencia Cliente",
    caption:
      "Tus clientes consultan el estado de su orden con código, cédula o teléfono sin saturar tu chat.",
    urlBar: "foxmart.app/rastrear-pedido",
  },
];

export function RealScreenshotsGallery() {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const current = SCREENSHOTS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
  const next = () => setIndex((i) => (i + 1) % SCREENSHOTS.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <>
      <div className="space-y-4">
        {/* Controles superiores: tabs rápidas + flechas */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {SCREENSHOTS.map((shot, i) => {
              const active = i === index;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-gradient-foxmart text-white shadow-md shadow-[#ea580c]/20"
                      : "bg-white text-[#1e293b] shadow-sm ring-1 ring-orange-200/70 hover:text-[#ea580c]"
                  }`}
                >
                  {shot.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold tabular-nums text-[#334155]">
              0{index + 1} / 0{SCREENSHOTS.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Captura anterior"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#09090b] shadow-sm ring-1 ring-orange-200/80 transition hover:bg-[#ea580c] hover:text-white hover:ring-[#ea580c]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente captura"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#09090b] shadow-sm ring-1 ring-orange-200/80 transition hover:bg-[#ea580c] hover:text-white hover:ring-[#ea580c]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visor principal único */}
        <article className="overflow-hidden rounded-3xl border border-orange-200/70 bg-white shadow-[0_20px_56px_rgba(40,40,50,0.08)]">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 truncate text-xs font-medium text-slate-500">
                {current.urlBar}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#09090b] shadow-sm ring-1 ring-slate-200 transition hover:bg-[#ea580c] hover:text-white hover:ring-[#ea580c]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Ampliar
            </button>
          </div>

          <div className="grid items-center lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[#121010] text-left lg:col-span-8"
              aria-label={`Ampliar captura: ${current.title}`}
            >
              <img
                src={current.src}
                alt={current.title}
                className="h-full w-full object-contain transition duration-300 hover:scale-[1.01]"
              />
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold text-[#ea580c]">
                  {current.tag}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-[#09090b] sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {current.caption}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 pt-4">
                {SCREENSHOTS.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Ir a ${shot.shortLabel}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index
                        ? "w-7 bg-[#ea580c]"
                        : "w-2 bg-orange-200 hover:bg-orange-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b0f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-white">{current.title}</p>
                <p className="text-xs text-slate-400">{current.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-black p-2">
              <img
                src={current.src}
                alt={current.title}
                className="mx-auto w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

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
    src: "/screenshots/storefront-food.webp",
    shortLabel: "Menú digital",
    title: "Menú digital con precios en USD y Bs.",
    tag: "Tienda y app",
    caption:
      "Catálogo rápido por categorías con conversión automática a tasa BCV y personalización directa desde el teléfono.",
    urlBar: "foxmart.app/t/machatexmex",
  },
  {
    src: "/screenshots/customizer-modal.webp",
    shortLabel: "Personalizador",
    title: "Modificadores de platos y notas a cocina",
    tag: "Restaurantes",
    caption:
      "Opciones obligatorias por cobertura o tamaño, salsas adicionales pagadas y notas directas para la comanda.",
    urlBar: "foxmart.app/t/machatexmex",
  },
  {
    src: "/screenshots/storefront-retail.webp",
    shortLabel: "Modo catálogo",
    title: "Adaptado a la imagen de cada comercio",
    tag: "Retail y hogar",
    caption:
      "Home Deluxe operando con catálogo fotográfico real, control de existencias y precios duales al día.",
    urlBar: "foxmart.app/t/homedeluxe2026",
  },
  {
    src: "/screenshots/order-tracker.webp",
    shortLabel: "Rastreo de pedido",
    title: "Consulta de estado sin saturar tu WhatsApp",
    tag: "Atención al cliente",
    caption:
      "El comprador revisa por dónde va su pedido ingresando número de orden, cédula o teléfono.",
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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      else if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
      else if (e.key === "ArrowRight")
        setIndex((i) => (i + 1) % SCREENSHOTS.length);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {SCREENSHOTS.map((shot, i) => {
              const active = i === index;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#f26419] text-white"
                      : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:text-stone-950 dark:border-white/15 dark:bg-[#141416] dark:text-stone-300 dark:hover:text-white"
                  }`}
                >
                  {shot.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono-num text-xs font-semibold text-stone-600 dark:text-stone-400">
              0{index + 1} / 0{SCREENSHOTS.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Captura anterior"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 transition hover:border-stone-300 hover:text-stone-950 dark:border-white/15 dark:bg-[#141416] dark:text-stone-200 dark:hover:border-white/30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente captura"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 transition hover:border-stone-300 hover:text-stone-950 dark:border-white/15 dark:bg-[#141416] dark:text-stone-200 dark:hover:border-white/30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-white/12 dark:bg-[#141416]">
          <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50/70 px-5 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
            <span className="font-mono-num truncate text-xs text-stone-500 dark:text-stone-400">
              {current.urlBar}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-stone-800 transition hover:border-[#f26419] hover:text-[#ea580c] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#f26419]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Ampliar pantalla
            </button>
          </div>

          <div className="grid items-center lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative block aspect-[16/10] w-full overflow-hidden border-b border-stone-200 bg-stone-100 text-left lg:col-span-8 lg:border-b-0 lg:border-r dark:border-white/10 dark:bg-[#0d0d0e]"
              aria-label={`Ampliar captura: ${current.title}`}
            >
              <img
                src={current.src}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <span className="text-xs font-semibold text-[#ea580c] dark:text-[#fb923c]">
                  {current.tag}
                </span>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-stone-900 dark:text-white">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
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
                    className={`h-1.5 rounded-full transition-all ${
                      i === index
                        ? "w-6 bg-[#f26419]"
                        : "w-2 bg-stone-300 hover:bg-stone-400 dark:bg-white/20 dark:hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#141416] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-white">{current.title}</p>
                <p className="text-xs text-stone-400">{current.caption}</p>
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
            <div className="max-h-[80vh] overflow-auto bg-[#0d0d0e] p-2">
              <img
                src={current.src}
                alt={current.title}
                decoding="async"
                className="mx-auto w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

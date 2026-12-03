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
    shortLabel: "Menú Digital",
    title: "Menú Digital + Precios USD y BCV",
    tag: "Tienda y App",
    caption:
      "Catálogo rápido por categorías con doble precio automático en USD y Bs. (BCV) y personalización directa.",
    urlBar: "foxmart.app/t/machatexmex",
  },
  {
    src: "/screenshots/customizer-modal.webp",
    shortLabel: "Personalizador",
    title: "Personalizador de Platos y Combos",
    tag: "Restaurantes",
    caption:
      "Variantes obligatorias por tamaño o cobertura, salsas y extras pagados, notas para cocina y total automático en USD y Bs.",
    urlBar: "foxmart.app/t/machatexmex",
  },
  {
    src: "/screenshots/storefront-retail.webp",
    shortLabel: "Modo Retail",
    title: "Adaptable a tu Marca y Catálogo",
    tag: "Retail & Hogar",
    caption:
      "Home Deluxe 2026 operando con catálogo real, fotos de producto y precios en USD y Bs. (tasa BCV).",
    urlBar: "foxmart.app/t/homedeluxe2026",
  },
  {
    src: "/screenshots/order-tracker.webp",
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
                      ? "bg-gradient-foxmart text-white shadow-md shadow-[#ea580c]/25"
                      : "border border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {shot.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold tabular-nums text-slate-300">
              0{index + 1} / 0{SCREENSHOTS.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Captura anterior"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:border-[#f26419] hover:bg-[#ea580c]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Siguiente captura"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:border-[#f26419] hover:bg-[#ea580c]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visor principal único */}
        <article className="overflow-hidden rounded-3xl border border-white/15 bg-[#11111a] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 truncate text-xs font-medium text-slate-400">
                {current.urlBar}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:border-[#f26419] hover:bg-[#ea580c]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Ampliar
            </button>
          </div>

          <div className="grid items-center lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0b0b0f] text-left lg:col-span-8"
              aria-label={`Ampliar captura: ${current.title}`}
            >
              <img
                src={current.src}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain transition duration-300 hover:scale-[1.01]"
              />
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <span className="inline-block rounded-full border border-[#f26419]/30 bg-[#f26419]/15 px-3 py-1 text-[11px] font-bold text-[#fb923c]">
                  {current.tag}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-white sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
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
                        ? "w-7 bg-[#f26419]"
                        : "w-2 bg-white/20 hover:bg-white/40"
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

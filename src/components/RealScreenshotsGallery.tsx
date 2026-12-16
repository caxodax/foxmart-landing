"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { IconName } from "@/data/modules";
import { ModuleIcon } from "./ModuleIcon";

interface LightboxShot {
  src: string;
  title: string;
  subtitle: string;
}

interface ShowcaseConfig {
  id: string;
  icon: IconName;
  merchant: string;
  rubro: string;
  pill: string;
  headline: string;
  detail: string;
  ctaLabel: string;
  backImg: string;
  backAlt: string;
  backIndex: number;
  backButtonLabel: string;
  floatImg: string;
  floatAlt: string;
  floatIndex: number;
  floatWidthClass: string;
  floatButtonLabel: string;
}

const LIGHTBOX_SHOTS: LightboxShot[] = [
  {
    src: "/foxmart/screenshots/storefront-food.webp",
    title: "Macha Tex-Mex · Menú digital directo",
    subtitle:
      "Precios sincronizados en divisa y moneda local, sin comisiones por pedido.",
  },
  {
    src: "/foxmart/screenshots/customizer-modal.webp",
    title: "Macha Tex-Mex · Personalizador y notas a cocina",
    subtitle:
      "Coberturas obligatorias, extras pagados y notas directas para la comanda.",
  },
  {
    src: "/foxmart/screenshots/storefront-retail.webp",
    title: "Home Deluxe · Catálogo comercial 24/7",
    subtitle:
      "Existencias reales conectadas con tu mostrador y buscador rápido por categoría.",
  },
  {
    src: "/foxmart/screenshots/order-tracker.webp",
    title: "Autogestión · Rastreo de pedido en vivo",
    subtitle:
      "El comprador consulta el estado con su número de orden o documento.",
  },
];

const SHOWCASES: ShowcaseConfig[] = [
  {
    id: "food",
    icon: "utensils",
    merchant: "Macha Tex-Mex",
    rubro: "Pedido online directo",
    pill: "0% comisión",
    headline:
      "Tu cliente arma su pedido, suma extras y envía notas directo a cocina.",
    detail:
      "Pedidos listos para preparar con conversión automática de moneda, sin intermediarios ni comisiones.",
    ctaLabel: "Cotizar mi restaurante →",
    backImg: "/foxmart/screenshots/storefront-food.webp",
    backAlt: "Menú digital de Macha Tex-Mex",
    backIndex: 0,
    backButtonLabel: "Ver menú",
    floatImg: "/foxmart/screenshots/customizer-card.webp",
    floatAlt: "Personalizador de platos y notas a cocina",
    floatIndex: 1,
    floatWidthClass: "w-[43%]",
    floatButtonLabel: "Ver personalizador",
  },
  {
    id: "retail",
    icon: "store",
    merchant: "Home Deluxe",
    rubro: "Catálogo y rastreo 24/7",
    pill: "Autogestión",
    headline:
      "Compras a cualquier hora con stock real y seguimiento sin saturar tu chat.",
    detail:
      "Existencias reales conectadas con tu mostrador y autogestión de envíos para tu comprador.",
    ctaLabel: "Cotizar mi tienda →",
    backImg: "/foxmart/screenshots/storefront-retail.webp",
    backAlt: "Catálogo digital de Home Deluxe",
    backIndex: 2,
    backButtonLabel: "Ver catálogo",
    floatImg: "/foxmart/screenshots/tracker-card.webp",
    floatAlt: "Consulta de rastreo de pedido en tiempo real",
    floatIndex: 3,
    floatWidthClass: "w-[54%]",
    floatButtonLabel: "Ver rastreador",
  },
];

export function RealScreenshotsGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + LIGHTBOX_SHOTS.length) % LIGHTBOX_SHOTS.length,
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % LIGHTBOX_SHOTS.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex]);

  const activeShot =
    lightboxIndex !== null ? LIGHTBOX_SHOTS[lightboxIndex] : null;

  return (
    <>
      <div className="grid gap-7 lg:grid-cols-2">
        {SHOWCASES.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-3xl border border-stone-300/85 bg-white p-5 shadow-[0_18px_45px_rgba(28,25,23,0.07)] sm:p-6 dark:border-white/12 dark:bg-[#141416] dark:shadow-none"
          >
            <div>
              {/* Cabecera del comercio */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f26419] text-white shadow-xs shadow-[#f26419]/25">
                    <ModuleIcon name={item.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-stone-900 dark:text-white">
                      {item.merchant}
                    </p>
                    <p className="truncate text-[13px] font-medium text-stone-700 dark:text-stone-300">
                      {item.rubro}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[#f26419]/25 bg-[#f26419]/10 px-3 py-1 text-xs font-bold text-[#ea580c] dark:text-[#fb923c]">
                  {item.pill}
                </span>
              </div>

              {/* Escenario con tienda de fondo + modal flotante en esquina */}
              <div className="relative mt-4 overflow-hidden rounded-2xl border border-stone-200/90 bg-[#f6efe5] p-3 pb-14 sm:p-4 sm:pb-16 dark:border-white/10 dark:bg-[#0d0d0e]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(item.backIndex)}
                  aria-label={`${item.backButtonLabel}: ${item.merchant}`}
                  className="group block w-[85%] overflow-hidden rounded-xl border border-stone-200/90 bg-white text-left shadow-md transition duration-300 hover:scale-[1.01] dark:border-white/10"
                >
                  <img
                    src={item.backImg}
                    alt={item.backAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[14/10] w-full object-cover object-top"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(item.floatIndex)}
                  aria-label={`${item.floatButtonLabel}: ${item.merchant}`}
                  className={`group absolute right-3 bottom-3 block overflow-hidden rounded-xl border border-stone-300/90 bg-white text-left shadow-[0_20px_45px_rgba(28,25,23,0.26)] ring-2 ring-white transition duration-300 hover:-translate-y-1 sm:right-4 sm:bottom-4 dark:border-white/15 dark:ring-[#141416] ${item.floatWidthClass}`}
                >
                  <img
                    src={item.floatImg}
                    alt={item.floatAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full object-contain"
                  />
                </button>
              </div>

              <h3 className="mt-5 text-lg font-extrabold tracking-tight text-stone-900 sm:text-xl dark:text-white">
                {item.headline}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                {item.detail}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-3.5 dark:border-white/10">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(item.backIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-[#faf7f2] px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#f26419]/50 hover:text-[#ea580c] dark:border-white/12 dark:bg-white/[0.05] dark:text-stone-200 dark:hover:text-[#fb923c]"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  {item.backButtonLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(item.floatIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-[#faf7f2] px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#f26419]/50 hover:text-[#ea580c] dark:border-white/12 dark:bg-white/[0.05] dark:text-stone-200 dark:hover:text-[#fb923c]"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  {item.floatButtonLabel}
                </button>
              </div>

              <a
                href="#cotizar"
                className="text-xs font-bold text-[#ea580c] hover:underline dark:text-[#fb923c]"
              >
                {item.ctaLabel}
              </a>
            </div>
          </article>
        ))}
      </div>

      {activeShot && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
        >
          <div
            className="animate-panel-in relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#141416] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">
                  {activeShot.title}
                </p>
                <p className="truncate text-sm text-stone-300">
                  {activeShot.subtitle}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <span className="font-mono-num pr-1 text-xs font-semibold text-stone-400">
                  0{lightboxIndex + 1}/0{LIGHTBOX_SHOTS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + LIGHTBOX_SHOTS.length) %
                        LIGHTBOX_SHOTS.length,
                    )
                  }
                  aria-label="Captura anterior"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#f26419]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % LIGHTBOX_SHOTS.length,
                    )
                  }
                  aria-label="Siguiente captura"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#f26419]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Cerrar vista ampliada"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="max-h-[80vh] overflow-auto bg-[#0d0d0e] p-2">
              <img
                src={activeShot.src}
                alt={activeShot.title}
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

"use client";

import { useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Maximize2,
  X,
} from "lucide-react";
import type { IconName } from "@/data/modules";
import { ModuleIcon } from "./ModuleIcon";

interface ScreenshotItem {
  src: string;
  icon: IconName;
  personaLabel: string;
  personaSub: string;
  merchantBadge: string;
  urlBar: string;
  canvasBg: string;
  headline: string;
  benefits: [string, string, string];
  impactStat: string;
  impactLabel: string;
}

const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: "/screenshots/storefront-food.webp",
    icon: "utensils",
    personaLabel: "Gastronomía y Delivery",
    personaSub: "Macha Tex-Mex · Menú directo",
    merchantBadge: "Caso real · Macha Tex-Mex",
    urlBar: "foxmart.app/t/machatexmex",
    canvasBg: "bg-[#fbf9f5]",
    headline: "Tus clientes arman su pedido solos, sin cobrarte comisión.",
    benefits: [
      "100% del dinero va directo a tus cuentas",
      "Precios claros en divisa y moneda local",
      "Abre al instante en el celular sin descargas",
    ],
    impactStat: "0% comisión",
    impactLabel: "Todo el margen se queda en tu negocio",
  },
  {
    src: "/screenshots/customizer-modal.webp",
    icon: "shopping-bag",
    personaLabel: "Extras y Comandas",
    personaSub: "Opciones claras para cocina",
    merchantBadge: "Caso real · Flujo a cocina",
    urlBar: "foxmart.app/t/machatexmex",
    canvasBg: "bg-[#231d18]",
    headline: "Sube cada ticket sugiriendo extras y enviando notas exactas.",
    benefits: [
      "Coberturas, tamaños y adicionales pagados",
      "Notas especiales directas a pantalla de cocina",
      "Cero confusiones por mensajes mal copiados",
    ],
    impactStat: "+Ticket medio",
    impactLabel: "Adicionales sugeridos antes de pagar",
  },
  {
    src: "/screenshots/storefront-retail.webp",
    icon: "store",
    personaLabel: "Tiendas y Retail",
    personaSub: "Home Deluxe · Catálogo 24/7",
    merchantBadge: "Caso real · Home Deluxe",
    urlBar: "foxmart.app/t/homedeluxe2026",
    canvasBg: "bg-[#fbf8f2]",
    headline: "Tu sucursal abierta día y noche con stock y precios al día.",
    benefits: [
      "Existencias reales conectadas con tu mostrador",
      "Buscador rápido por categoría o referencia",
      "Adaptado a la identidad visual de tu marca",
    ],
    impactStat: "Ventas 24/7",
    impactLabel: "Catálogo conectado a tu inventario real",
  },
  {
    src: "/screenshots/order-tracker.webp",
    icon: "truck",
    personaLabel: "Rastreo en Vivo",
    personaSub: "Autogestión del comprador",
    merchantBadge: "Caso real · Post-venta",
    urlBar: "foxmart.app/rastrear-pedido",
    canvasBg: "bg-[#4b4b48]",
    headline: "Tu cliente consulta su envío solo, sin saturar tu atención.",
    benefits: [
      "Búsqueda rápida con orden o documento",
      "Avance claro desde preparación hasta entrega",
      "Tu equipo se enfoca en vender, no en responder",
    ],
    impactStat: "−70% chats",
    impactLabel: "Menos consultas repetidas de estado",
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
      <div>
        {/* Selector de rubros/escenarios reales */}
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {SCREENSHOTS.map((shot, i) => {
            const active = i === index;
            const stepNum = `0${i + 1}`;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={active}
                className={`flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition sm:flex-row sm:items-center sm:gap-3 sm:p-3.5 ${
                  active
                    ? "border-[#f26419]/70 bg-[#221c18] shadow-[0_8px_24px_rgba(242,100,25,0.16)]"
                    : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                }`}
              >
                <div className="flex w-full items-center justify-between sm:w-auto">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                      active
                        ? "bg-[#f26419] text-white shadow-xs shadow-[#f26419]/30"
                        : "bg-white/10 text-stone-300"
                    }`}
                  >
                    <ModuleIcon name={shot.icon} className="h-4 w-4" />
                  </span>
                  <span
                    className={`font-mono-num text-[11px] font-bold sm:hidden ${
                      active ? "text-[#fb923c]" : "text-stone-400"
                    }`}
                  >
                    {stepNum}
                  </span>
                </div>

                <div className="min-w-0 w-full flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-extrabold text-white sm:text-sm">
                      {shot.personaLabel}
                    </span>
                    <span
                      className={`font-mono-num hidden shrink-0 text-[11px] font-bold sm:inline ${
                        active ? "text-[#fb923c]" : "text-stone-500"
                      }`}
                    >
                      {stepNum}
                    </span>
                  </div>
                  <p className="mt-0.5 hidden truncate text-xs text-stone-400 sm:block">
                    {shot.personaSub}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tarjeta principal Split desde md (768px+) para evitar apilado prematuro en ~900px */}
        <article className="mt-4 overflow-hidden rounded-2xl border border-white/15 bg-[#1b1c20] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div
            key={current.src}
            className="animate-panel-in grid items-stretch md:grid-cols-12"
          >
            {/* Izquierda: Ventana de navegador con fondo adaptado al comercio (sin barras negras) */}
            <div className="flex flex-col border-b border-white/10 md:col-span-7 md:border-r md:border-b-0">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121215] px-4 py-2.5">
                <span className="font-mono-num inline-flex min-w-0 items-center gap-1.5 rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-stone-200">
                  <Lock
                    className="h-3 w-3 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="truncate">{current.urlBar}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:border-[#f26419] hover:bg-[#f26419]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Ampliar
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Ampliar captura: ${current.merchantBadge}`}
                className={`group relative block aspect-[4/3] w-full flex-1 overflow-hidden p-2 text-left sm:p-3 ${current.canvasBg}`}
              >
                <img
                  src={current.src}
                  alt={current.headline}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute right-4 bottom-4 hidden items-center gap-1.5 rounded-full bg-stone-950/80 px-3 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-xs transition group-hover:opacity-100 sm:inline-flex">
                  <Maximize2
                    className="h-3 w-3 text-[#fb923c]"
                    aria-hidden="true"
                  />
                  Ver en grande
                </span>
              </button>
            </div>

            {/* Derecha: Identificación del comerciante + sinergia esmeralda de aprobación */}
            <div className="relative flex flex-col justify-between overflow-hidden p-5 sm:p-6 lg:p-7 md:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.12),transparent_65%)]"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#f26419]/20 px-2.5 py-1 text-xs font-bold text-[#fdba74]">
                    {current.merchantBadge}
                  </span>
                  <span className="font-mono-num inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                    <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                    Activo
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-white lg:text-xl">
                  {current.headline}
                </h3>

                <ul className="mt-4 space-y-2">
                  {current.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-xs font-medium text-stone-200 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                        <Check
                          className="h-2.5 w-2.5 stroke-[3]"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-5 space-y-3.5">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.10] px-4 py-3">
                  <p className="font-mono-num text-xl font-extrabold text-emerald-300 sm:text-2xl">
                    {current.impactStat}
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-50/85">
                    {current.impactLabel}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <a
                    href="#cotizar"
                    className="text-xs font-bold text-[#fb923c] transition hover:text-white hover:underline"
                  >
                    Configurar para mi negocio →
                  </a>

                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-num pr-1 text-xs font-semibold text-stone-400">
                      0{index + 1}/0{SCREENSHOTS.length}
                    </span>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Captura anterior"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-stone-200 transition hover:border-[#f26419] hover:bg-[#f26419] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Siguiente captura"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-stone-200 transition hover:border-[#f26419] hover:bg-[#f26419] hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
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
          aria-label={current.headline}
        >
          <div
            className="animate-panel-in relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#141416] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-white">
                  {current.merchantBadge}
                </p>
                <p className="text-xs text-stone-400">{current.headline}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-[#0d0d0e] p-2">
              <img
                src={current.src}
                alt={current.headline}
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

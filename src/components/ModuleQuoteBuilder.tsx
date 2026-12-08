"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import {
  ADDON_MODULES,
  CORE_MODULES,
  PHONE_SHOWCASE_SLIDES,
  type BranchTier,
  type PhoneSlide,
} from "@/data/modules";
import { buildWhatsappUrl } from "@/config/site";
import { ModuleIcon, WhatsAppIcon } from "./ModuleIcon";
import { PhoneShowcaseMockup } from "./PhoneShowcaseMockup";

export function ModuleQuoteBuilder() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [appliedProfileLabel, setAppliedProfileLabel] = useState<string | null>(
    null,
  );
  const [branches, setBranches] = useState<BranchTier>("1");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [businessName, setBusinessName] = useState("");
  const [countryCurrency, setCountryCurrency] = useState("");

  const activeSlide = PHONE_SHOWCASE_SLIDES[activeSlideIndex];

  const applySlideToQuote = (slide: PhoneSlide) => {
    setAppliedProfileLabel(slide.presetLabel);
    setBranches(slide.defaultBranches);
    setSelectedAddons([...slide.defaultAddons]);
    document
      .getElementById("cotizar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectBranches = (option: BranchTier) => {
    setBranches(option);
    setAppliedProfileLabel(null);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setAppliedProfileLabel(null);
  };

  const prevSlide = () =>
    setActiveSlideIndex(
      (i) => (i - 1 + PHONE_SHOWCASE_SLIDES.length) % PHONE_SHOWCASE_SLIDES.length,
    );
  const nextSlide = () =>
    setActiveSlideIndex((i) => (i + 1) % PHONE_SHOWCASE_SLIDES.length);

  const selectedModules = ADDON_MODULES.filter((m) =>
    selectedAddons.includes(m.id),
  );
  const selectedNames = selectedModules.map((m) => m.name);

  const cleanName = businessName.trim();
  const cleanRegion = countryCurrency.trim();

  const quoteLines = ["Hola, quiero cotizar Foxmart y agendar una demo."];
  if (cleanName) quoteLines.push(`• Negocio: ${cleanName}`);
  if (cleanRegion) quoteLines.push(`• País / moneda: ${cleanRegion}`);
  if (appliedProfileLabel) quoteLines.push(`• Perfil: ${appliedProfileLabel}`);
  quoteLines.push(`• Sucursales: ${branches}`);
  quoteLines.push(
    "• Núcleo base: Tienda Online y App + Punto de Venta + Inventario + Multimoneda",
  );
  quoteLines.push(
    selectedNames.length > 0
      ? `• Módulos adicionales: ${selectedNames.join(", ")}`
      : "• Configuración: Solo núcleo base",
  );

  const quoteMessage = quoteLines.join("\n");
  const demoMessage =
    "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.";

  return (
    <>
      {/* 4. BLANCO PURO (#FFFFFF) — Vitrina móvil interactiva por rubros */}
      <section
        id="industrias"
        className="scroll-mt-20 border-t border-b border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Izquierda: Lista interactiva de 5 vistas + CTA contextual al cotizador */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-[#faf7f2] px-3 py-1 text-xs font-semibold text-[#ea580c] dark:border-[#f26419]/30 dark:bg-[#0d0d0e] dark:text-[#fb923c]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f26419]" />
              Lo que controlas tú y tu equipo
            </div>

            <h2 className="mt-3.5 text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
              Por dentro: tu caja, tus sedes y tus ganancias en el teléfono.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
              Mientras tus clientes compran arriba, tú supervisas ventas por
              hora, stock, cocina, créditos y entregas en tiempo real.
            </p>

            <div className="mt-6 space-y-2">
              {PHONE_SHOWCASE_SLIDES.map((slide, idx) => {
                const active = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-pressed={active}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                      active
                        ? "border-[#f26419] bg-[#fdf6ef] shadow-xs dark:border-[#f26419]/70 dark:bg-[#1b1613]"
                        : "border-stone-200/80 bg-[#faf8f4] hover:border-stone-300 hover:bg-white dark:border-white/10 dark:bg-[#0d0d0e] dark:hover:border-white/25 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                        active
                          ? "bg-[#f26419] text-white shadow-xs shadow-[#f26419]/25"
                          : "bg-stone-200/75 text-stone-700 dark:bg-white/10 dark:text-stone-300"
                      }`}
                    >
                      <ModuleIcon name={slide.icon} className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-stone-900 sm:text-[15px] dark:text-white">
                          {slide.title}
                        </span>
                        <span
                          className={`font-mono-num shrink-0 text-[11px] font-bold ${
                            active
                              ? "text-[#ea580c] dark:text-[#fb923c]"
                              : "text-stone-500 dark:text-stone-400"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] leading-snug text-stone-800 dark:text-stone-200">
                        {slide.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => applySlideToQuote(activeSlide)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#f26419] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#f26419]/25 transition hover:bg-[#ea580c] active:scale-[0.99] sm:text-[15px]"
              >
                Cotizar este perfil ↓
              </button>
              <span className="text-sm font-medium text-stone-800 dark:text-stone-200">
                Arranque en 24–48 h · Sin comisiones por venta.
              </span>
            </div>
          </div>

          {/* Derecha: Smartphone interactivo con flechas y 5 vistas */}
          <div className="min-w-0 lg:col-span-6">
            <PhoneShowcaseMockup
              activeIndex={activeSlideIndex}
              onSelect={setActiveSlideIndex}
              onPrev={prevSlide}
              onNext={nextSlide}
            />
          </div>
        </div>
      </section>

      {/* 5. CREMA ARENA (#F2EAE0) — Cotizador Modular Personalizable */}
      <section
        id="cotizar"
        className="scroll-mt-20 border-b border-stone-300/70 bg-[#f2eae0] py-16 sm:py-24 dark:border-white/10 dark:bg-[#0d0d0e]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Columna izquierda: Configuración */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-white/12 dark:bg-[#141416]">
              <h2 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
                Arma tu configuración en 30 segundos
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                El núcleo base siempre viene incluido. Suma únicamente los
                módulos que tu operación necesite hoy.
              </p>

              {appliedProfileLabel && (
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-800 dark:border-emerald-500/30 dark:text-emerald-300">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Base cargada: {appliedProfileLabel}</span>
                </div>
              )}

              {/* Paso 1: Sedes */}
              <div className="mt-6">
                <p className="text-sm font-bold text-stone-800 dark:text-stone-200">
                  1. Cantidad de sucursales
                </p>
                <div className="mt-2 inline-flex rounded-xl border border-stone-200 bg-stone-100/80 p-1 dark:border-white/15 dark:bg-[#0d0d0e]">
                  {(["1", "2-5", "6+"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => selectBranches(option)}
                      className={`font-mono-num rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                        branches === option
                          ? "bg-[#f26419] text-white shadow-sm"
                          : "text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
                      }`}
                    >
                      {option === "1" ? "1 sede" : `${option} sedes`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Paso 2: Módulos opcionales */}
              <div className="mt-6">
                <p className="text-sm font-bold text-stone-800 dark:text-stone-200">
                  2. Módulos adicionales (toca para incluir)
                </p>
                <div className="mt-2.5 space-y-2.5">
                  {ADDON_MODULES.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        aria-pressed={active}
                        className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-150 active:scale-[0.99] ${
                          active
                            ? "border-[#f26419] bg-orange-50/70 shadow-sm dark:bg-[#f26419]/15"
                            : "border-stone-200 bg-[#faf8f5]/60 hover:border-stone-300 hover:bg-white dark:border-white/12 dark:bg-white/[0.02] dark:hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                              active
                                ? "bg-[#f26419] text-white shadow-sm shadow-[#f26419]/25"
                                : "bg-stone-200/70 text-stone-700 dark:bg-white/10 dark:text-stone-300"
                            }`}
                          >
                            <ModuleIcon
                              name={addon.icon}
                              className="h-4 w-4"
                            />
                          </div>
                          <div>
                            <span className="block text-sm font-bold text-stone-900 dark:text-white">
                              {addon.name}
                            </span>
                            <p className="mt-0.5 text-sm text-stone-800 dark:text-stone-200">
                              {addon.tagline}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition ${
                            active
                              ? "border-[#f26419] bg-[#f26419] text-white"
                              : "border-stone-300 bg-white dark:border-stone-600 dark:bg-transparent"
                          }`}
                        >
                          {active && (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Paso 3: Datos opcionales para personalizar el mensaje */}
              <div className="mt-6 border-t border-stone-200/80 pt-5 dark:border-white/10">
                <p className="text-sm font-bold text-stone-800 dark:text-stone-200">
                  3. Personaliza tu envío (opcional)
                </p>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-business"
                      className="block text-xs font-semibold text-stone-800 dark:text-stone-200"
                    >
                      Nombre de tu negocio
                    </label>
                    <input
                      id="quote-business"
                      type="text"
                      maxLength={60}
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Ej. Café Central / Tienda Nova"
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-[#faf8f5] px-3.5 py-2 text-sm font-medium text-stone-900 placeholder:text-stone-500 focus:border-[#f26419] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0d0d0e] dark:text-white dark:placeholder:text-stone-400 dark:focus:border-[#f26419]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-region"
                      className="block text-xs font-semibold text-stone-800 dark:text-stone-200"
                    >
                      País o moneda
                    </label>
                    <input
                      id="quote-region"
                      type="text"
                      maxLength={40}
                      value={countryCurrency}
                      onChange={(e) => setCountryCurrency(e.target.value)}
                      placeholder="Ej. Colombia · COP / USD"
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-[#faf8f5] px-3.5 py-2 text-sm font-medium text-stone-900 placeholder:text-stone-500 focus:border-[#f26419] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0d0d0e] dark:text-white dark:placeholder:text-stone-400 dark:focus:border-[#f26419]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha: Tarjeta lateral de Orden en carbón profundo */}
            <div className="overflow-hidden rounded-2xl border border-stone-900/10 bg-[#141416] text-white shadow-2xl lg:sticky lg:top-24 lg:col-span-5 dark:border-white/15 dark:bg-[#18181c]">
              <div className="h-1.5 w-full bg-[#f26419]" />
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">
                      {cleanName
                        ? `Resumen para ${cleanName}`
                        : "Resumen de tu plan"}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-stone-300">
                      {cleanRegion ||
                        (appliedProfileLabel
                          ? `Perfil: ${appliedProfileLabel}`
                          : "Adaptado a tu operación actual")}
                    </p>
                  </div>
                  <span className="font-mono-num shrink-0 rounded-lg bg-[#f26419]/20 px-2.5 py-1 text-xs font-bold text-[#fb923c]">
                    {branches === "1" ? "1 sede" : `${branches} sedes`}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-stone-300">
                    Núcleo base incluido
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-stone-100">
                    {CORE_MODULES.map((mod) => (
                      <li key={mod.id} className="flex items-center gap-2">
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{mod.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-dashed border-white/15 pt-4">
                  <p className="text-xs font-semibold text-stone-300">
                    Módulos adicionales ({selectedModules.length})
                  </p>
                  {selectedModules.length === 0 ? (
                    <p className="mt-1.5 text-sm text-stone-300">
                      Ninguno seleccionado (arrancas solo con el núcleo base).
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5 text-sm text-white">
                      {selectedModules.map((mod) => (
                        <li
                          key={mod.id}
                          className="animate-panel-in flex items-center gap-2 font-medium"
                        >
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#fb923c]"
                            aria-hidden="true"
                          />
                          <span>{mod.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  <a
                    href={buildWhatsappUrl(quoteMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#16A34A]/25 transition hover:bg-[#15803D] active:scale-[0.99]"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                    Enviar cotización por WhatsApp
                  </a>
                  <a
                    href={buildWhatsappUrl(demoMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-stone-100 transition hover:border-[#25D366]/50 hover:bg-[#16A34A]/15 hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    Solo agendar demo de 15 min
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

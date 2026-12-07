"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import {
  ADDON_MODULES,
  CORE_MODULES,
  INDUSTRY_PRESETS,
  ONBOARDING_STEPS,
  type BranchTier,
  type IndustryPreset,
} from "@/data/modules";
import { buildWhatsappUrl } from "@/config/site";
import { ModuleIcon } from "./ModuleIcon";

export function ModuleQuoteBuilder() {
  const [activePresetId, setActivePresetId] = useState<
    IndustryPreset["id"] | null
  >(null);
  const [branches, setBranches] = useState<BranchTier>("1");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [businessName, setBusinessName] = useState("");
  const [countryCurrency, setCountryCurrency] = useState("");

  const applyPreset = (preset: IndustryPreset, scrollToQuote: boolean) => {
    setActivePresetId(preset.id);
    setBranches(preset.defaultBranches);
    setSelectedAddons([...preset.defaultAddons]);
    if (scrollToQuote) {
      document
        .getElementById("cotizar")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const selectBranches = (option: BranchTier) => {
    setBranches(option);
    setActivePresetId(null);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setActivePresetId(null);
  };

  const activePreset =
    INDUSTRY_PRESETS.find((preset) => preset.id === activePresetId) ?? null;
  const selectedModules = ADDON_MODULES.filter((m) =>
    selectedAddons.includes(m.id),
  );
  const selectedNames = selectedModules.map((m) => m.name);

  const cleanName = businessName.trim();
  const cleanRegion = countryCurrency.trim();

  const quoteLines = ["Hola, quiero cotizar Foxmart y agendar una demo."];
  if (cleanName) quoteLines.push(`• Negocio: ${cleanName}`);
  if (cleanRegion) quoteLines.push(`• País / moneda: ${cleanRegion}`);
  if (activePreset) quoteLines.push(`• Rubro: ${activePreset.title}`);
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
      {/* 4. BLANCO PURO (#FFFFFF) — Rubros interactivos + Riel de arranque */}
      <section
        id="industrias"
        className="scroll-mt-20 border-t border-b border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
          {/* Izquierda: Promesa + Riel vertical de 3 días */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
              Se adapta a tu rubro y arranca en días.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Toca el perfil más cercano a tu negocio para precargar los módulos
              sugeridos en el cotizador de abajo.
            </p>

            <div className="relative mt-7 space-y-5 pl-6">
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[6px] border-l border-stone-300 dark:border-white/15"
              />
              {ONBOARDING_STEPS.map((item) => (
                <div key={item.step} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#f26419] dark:border-[#141416]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num rounded bg-[#f7f1e8] px-2 py-0.5 text-[11px] font-bold text-[#ea580c] dark:bg-[#f26419]/20 dark:text-[#fb923c]">
                      {item.timeframe}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Derecha: 3 perfiles horizontales interactivos que precargan el cotizador */}
          <div className="space-y-3 lg:col-span-7">
            {INDUSTRY_PRESETS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset, true)}
                  aria-pressed={active}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    active
                      ? "border-[#f26419] bg-[#fdf6ef] shadow-sm dark:border-[#f26419]/70 dark:bg-[#1b1613]"
                      : "border-stone-200/90 bg-[#faf7f2] hover:border-[#f26419]/50 hover:bg-white dark:border-white/10 dark:bg-[#0d0d0e] dark:hover:border-white/25"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                          active
                            ? "bg-[#f26419] text-white shadow-sm shadow-[#f26419]/25"
                            : "bg-stone-200/80 text-stone-800 dark:bg-white/10 dark:text-stone-200"
                        }`}
                      >
                        <ModuleIcon name={preset.icon} className="h-5 w-5" />
                      </span>
                      <h3 className="text-base font-extrabold text-stone-900 dark:text-white">
                        {preset.title}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                        active
                          ? "bg-[#f26419]/15 text-[#ea580c] dark:bg-[#f26419]/25 dark:text-[#fdba74]"
                          : "bg-white text-stone-700 shadow-2xs dark:bg-white/10 dark:text-stone-200"
                      }`}
                    >
                      {active ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 stroke-[2.5]"
                            aria-hidden="true"
                          />
                          <span>Cargado abajo</span>
                        </>
                      ) : (
                        <span>Precargar ↓</span>
                      )}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {preset.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {preset.includedTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-num rounded-md border border-stone-200/90 bg-white px-2 py-0.5 text-[11px] font-semibold text-stone-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-stone-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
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
              <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                El núcleo base siempre viene incluido. Parte de un perfil o
                ajusta cada módulo a tu medida.
              </p>

              {/* Atajos rápidos por rubro */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {INDUSTRY_PRESETS.map((preset) => {
                  const active = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset, false)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                        active
                          ? "border-[#f26419] bg-[#f26419] text-white shadow-xs"
                          : "border-stone-200 bg-[#faf8f5] text-stone-700 hover:border-stone-300 hover:text-stone-950 dark:border-white/12 dark:bg-white/[0.04] dark:text-stone-200 dark:hover:border-white/25"
                      }`}
                    >
                      <ModuleIcon name={preset.icon} className="h-3.5 w-3.5" />
                      <span>{preset.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Paso 1: Sedes */}
              <div className="mt-6">
                <p className="text-xs font-bold text-stone-700 dark:text-stone-300">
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
                          : "text-stone-600 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
                      }`}
                    >
                      {option === "1" ? "1 sede" : `${option} sedes`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Paso 2: Módulos opcionales */}
              <div className="mt-6">
                <p className="text-xs font-bold text-stone-700 dark:text-stone-300">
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
                            <p className="text-xs text-stone-600 dark:text-stone-400">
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
                <p className="text-xs font-bold text-stone-700 dark:text-stone-300">
                  3. Personaliza tu envío (opcional)
                </p>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-business"
                      className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400"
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
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-[#faf8f5] px-3.5 py-2 text-xs font-medium text-stone-900 placeholder:text-stone-400 focus:border-[#f26419] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0d0d0e] dark:text-white dark:placeholder:text-stone-500 dark:focus:border-[#f26419]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-region"
                      className="block text-[11px] font-semibold text-stone-600 dark:text-stone-400"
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
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-[#faf8f5] px-3.5 py-2 text-xs font-medium text-stone-900 placeholder:text-stone-400 focus:border-[#f26419] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0d0d0e] dark:text-white dark:placeholder:text-stone-500 dark:focus:border-[#f26419]"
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
                    <p className="mt-0.5 truncate text-xs text-stone-400">
                      {cleanRegion ||
                        (activePreset
                          ? `Perfil: ${activePreset.shortLabel}`
                          : "Adaptado a tu operación actual")}
                    </p>
                  </div>
                  <span className="font-mono-num shrink-0 rounded-lg bg-[#f26419]/20 px-2.5 py-1 text-xs font-bold text-[#fb923c]">
                    {branches === "1" ? "1 sede" : `${branches} sedes`}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold text-stone-400">
                    Núcleo base incluido
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-stone-200">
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
                  <p className="text-[11px] font-semibold text-stone-400">
                    Módulos adicionales ({selectedModules.length})
                  </p>
                  {selectedModules.length === 0 ? (
                    <p className="mt-1.5 text-xs text-stone-400">
                      Ninguno seleccionado (arrancas solo con el núcleo base).
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5 text-xs text-white">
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f26419] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#f26419]/25 transition hover:bg-[#ea580c] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Enviar cotización por WhatsApp
                  </a>
                  <a
                    href={buildWhatsappUrl(demoMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-stone-200 transition hover:bg-white/10 hover:text-white"
                  >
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

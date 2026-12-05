"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { ADDON_MODULES, CORE_MODULES } from "@/data/modules";
import { buildWhatsappUrl } from "@/config/site";
import { ModuleIcon } from "./ModuleIcon";

export function ModuleQuoteBuilder() {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [branches, setBranches] = useState<"1" | "2-5" | "6+">("1");

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedModules = ADDON_MODULES.filter((m) =>
    selectedAddons.includes(m.id),
  );
  const selectedNames = selectedModules.map((m) => m.name);

  const quoteMessage = [
    "Hola, quiero cotizar Foxmart y agendar una demo.",
    `• Sucursales: ${branches}`,
    "• Núcleo base: Tienda Online y App + Punto de Venta + Inventario + Multimoneda",
    selectedNames.length > 0
      ? `• Módulos adicionales: ${selectedNames.join(", ")}`
      : "• Configuración: Solo núcleo base",
  ].join("\n");

  const demoMessage =
    "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      {/* Columna izquierda: Configuración */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-white/12 dark:bg-[#141416]">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
          Arma tu configuración en 30 segundos
        </h2>
        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
          El núcleo base siempre viene incluido. Suma únicamente los módulos que
          tu operación necesite hoy.
        </p>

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
                onClick={() => setBranches(option)}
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
                      <ModuleIcon name={addon.icon} className="h-4 w-4" />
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
                    {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Columna derecha: Tarjeta lateral de Orden en carbón profundo */}
      <div className="overflow-hidden rounded-2xl border border-stone-900/10 bg-[#141416] text-white shadow-2xl lg:sticky lg:top-24 lg:col-span-5 dark:border-white/15 dark:bg-[#18181c]">
        <div className="h-1.5 w-full bg-[#f26419]" />
        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-sm font-bold text-white">Resumen de tu plan</p>
              <p className="text-xs text-stone-400">
                Adaptado a tu operación actual
              </p>
            </div>
            <span className="font-mono-num rounded-lg bg-[#f26419]/20 px-2.5 py-1 text-xs font-bold text-[#fb923c]">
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
  );
}

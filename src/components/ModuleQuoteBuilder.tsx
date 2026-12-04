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

  const selectedNames = ADDON_MODULES.filter((m) =>
    selectedAddons.includes(m.id),
  ).map((m) => m.name);

  const quoteMessage = [
    "Hola, quiero cotizar Foxmart y agendar una demo.",
    `• Sucursales: ${branches}`,
    "• Núcleo base: Tienda Online y App + Caja + Inventario + Tasa BCV",
    selectedNames.length > 0
      ? `• Módulos adicionales: ${selectedNames.join(", ")}`
      : "• Configuración: Solo núcleo base",
  ].join("\n");

  const demoMessage =
    "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.";

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 dark:border-white/12 dark:bg-[#141416]">
      <div className="flex flex-col gap-5 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-white/10">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
            Arma tu configuración en 30 segundos
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-stone-600 dark:text-stone-400">
            El núcleo base siempre viene incluido. Marca únicamente los módulos
            extra que tu operación necesite hoy.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end">
          <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
            Cantidad de sucursales
          </span>
          <div className="mt-1.5 inline-flex rounded-lg border border-stone-200 bg-stone-100/80 p-1 dark:border-white/15 dark:bg-[#0d0d0e]">
            {(["1", "2-5", "6+"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBranches(option)}
                className={`font-mono-num rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  branches === option
                    ? "bg-white text-stone-900 shadow-sm dark:bg-[#f26419] dark:text-white"
                    : "text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white"
                }`}
              >
                {option === "1" ? "1 sede" : `${option} sedes`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 border-b border-stone-200 pb-5 dark:border-white/10">
        <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
          Incluido en toda instalación base:
        </p>
        <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-700 dark:text-stone-300">
          {CORE_MODULES.map((mod) => (
            <span key={mod.id} className="inline-flex items-center gap-1.5">
              <Check
                className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              {mod.name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold text-stone-700 dark:text-stone-300">
          Módulos opcionales (selecciona si aplican a tu negocio):
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {ADDON_MODULES.map((addon) => {
            const active = selectedAddons.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                onClick={() => toggleAddon(addon.id)}
                aria-pressed={active}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-[#f26419] bg-[#f26419]/[0.06] dark:bg-[#f26419]/15"
                    : "border-stone-200 bg-[#faf8f5]/60 hover:border-stone-300 dark:border-white/12 dark:bg-white/[0.02] dark:hover:border-white/25"
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      active
                        ? "bg-[#f26419] text-white"
                        : "bg-stone-200/70 text-stone-700 dark:bg-white/10 dark:text-stone-300"
                    }`}
                  >
                    <ModuleIcon name={addon.icon} className="h-4 w-4" />
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      active
                        ? "border-[#f26419] bg-[#f26419] text-white"
                        : "border-stone-300 dark:border-stone-600"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </div>
                <div className="mt-3">
                  <span className="block text-sm font-bold text-stone-900 dark:text-white">
                    {addon.name}
                  </span>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                    {addon.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/10">
        <div className="space-y-1 text-xs text-stone-600 dark:text-stone-400">
          <div>
            <span>Resumen: </span>
            <span className="font-semibold text-stone-900 dark:text-white">
              <span className="font-mono-num">
                {branches === "1" ? "1 sede" : `${branches} sedes`}
              </span>{" "}
              + Núcleo base
              {selectedNames.length > 0
                ? ` + ${selectedNames.join(" + ")}`
                : ""}
            </span>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Incluye demostración en vivo de 15 minutos con ejemplos de tu rubro.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <a
            href={buildWhatsappUrl(demoMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
          >
            Solo agendar demo
          </a>
          <a
            href={buildWhatsappUrl(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f26419] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#ea580c]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enviar cotización por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { ADDON_MODULES, CORE_MODULES } from "@/data/modules";
import { buildWhatsappUrl } from "@/config/site";
import { ModuleIcon } from "./ModuleIcon";

export function ModuleQuoteBuilder() {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "food-service",
  ]);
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
    "• Núcleo base: Tienda Online PWA + POS + Inventario + Multimoneda BCV",
    selectedNames.length > 0
      ? `• Módulos adicionales: ${selectedNames.join(", ")}`
      : "• Sin módulos adicionales por ahora",
  ].join("\n");

  const demoMessage =
    "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-col gap-2 border-b border-slate-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
            Cotizador modular
          </span>
          <h3 className="mt-3 text-2xl font-bold text-white">
            Arma tu Foxmart según lo que necesitas hoy
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            El núcleo base siempre viene incluido. Selecciona los módulos
            adicionales y solicita tu cotización o demo.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Sucursales
          </span>
          <div className="mt-1.5 inline-flex rounded-lg border border-slate-700 bg-slate-950 p-1">
            {(["1", "2-5", "6+"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBranches(option)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  branches === option
                    ? "bg-orange-500 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {option === "1" ? "1 sede" : `${option} sedes`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Núcleo incluido */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Incluido en el núcleo base
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {CORE_MODULES.map((mod) => (
            <span
              key={mod.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              {mod.name}
            </span>
          ))}
        </div>
      </div>

      {/* Módulos activables */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Módulos activables (haz clic para incluir en tu cotización)
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {ADDON_MODULES.map((addon) => {
            const active = selectedAddons.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                onClick={() => toggleAddon(addon.id)}
                aria-pressed={active}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    active
                      ? "bg-orange-500 text-white"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  <ModuleIcon name={addon.icon} className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white text-sm">
                      {addon.name}
                    </span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? "border-orange-500 bg-orange-500 text-white"
                          : "border-slate-600"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{addon.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CTAs */}
      <div className="mt-8 flex flex-col gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          Configuración actual:{" "}
          <span className="font-semibold text-slate-200">
            Núcleo Base + {selectedNames.length} módulo
            {selectedNames.length === 1 ? "" : "s"} ({branches}{" "}
            {branches === "1" ? "sede" : "sedes"})
          </span>
        </p>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <a
            href={buildWhatsappUrl(demoMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Solicitar Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={buildWhatsappUrl(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Cotizar estos módulos
          </a>
        </div>
      </div>
    </div>
  );
}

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
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#11111a]/95 p-6 shadow-2xl sm:p-10">
      <div
        className="pointer-events-none -right-24 -top-24 absolute h-72 w-72 rounded-full bg-[#7732f5]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none -bottom-24 -left-24 absolute h-72 w-72 rounded-full bg-[#ff8a5b]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#906fff]/35 bg-[#7732f5]/15 px-3 py-1 text-xs font-semibold text-[#c4b5fd]">
            Cotizador modular
          </span>
          <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            Arma tu Foxmart{" "}
            <span className="text-gradient-foxbyte">a tu medida</span>
          </h3>
          <p className="mt-1.5 text-sm text-slate-400">
            El núcleo base siempre viene incluido. Marca los módulos que
            necesitas y recibe tu cotización o demo al instante.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Cantidad de sedes
          </span>
          <div className="mt-1.5 inline-flex rounded-full border border-white/10 bg-black/50 p-1">
            {(["1", "2-5", "6+"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBranches(option)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  branches === option
                    ? "bg-gradient-foxbyte text-white shadow"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {option === "1" ? "1 sede" : `${option} sedes`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-6">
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

      <div className="relative mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Módulos activables (clic para sumar a tu cotización)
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
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#906fff] bg-[#7732f5]/15 shadow-lg shadow-[#7732f5]/15"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? "bg-gradient-foxbyte text-white"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    <ModuleIcon name={addon.icon} className="h-4 w-4" />
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? "border-[#906fff] bg-[#7732f5] text-white"
                        : "border-slate-600"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </div>
                <div className="mt-3">
                  <span className="block text-sm font-bold text-white">
                    {addon.name}
                  </span>
                  <p className="mt-1 text-xs text-slate-400">{addon.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          Tu selección:{" "}
          <span className="font-semibold text-white">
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
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Solicitar Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={buildWhatsappUrl(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-slate-100"
          >
            <MessageCircle className="h-4 w-4 text-[#7732f5]" aria-hidden="true" />
            Cotizar estos módulos
          </a>
        </div>
      </div>
    </div>
  );
}

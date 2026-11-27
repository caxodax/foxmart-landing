"use client";

import { useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { ADDON_MODULES, CORE_MODULES } from "@/data/modules";
import { buildWhatsappUrl } from "@/config/site";
import { ModuleIcon } from "./ModuleIcon";

export function ModuleQuoteBuilder() {
  // Efecto por defecto: 1 sede + solo núcleo base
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
    "• Núcleo base: Tienda Online PWA + POS + Inventario + Multimoneda BCV",
    selectedNames.length > 0
      ? `• Módulos adicionales: ${selectedNames.join(", ")}`
      : "• Configuración: Solo núcleo base",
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

      {/* Header + Selector de sedes (Región común) */}
      <div className="relative flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#a286ff]">
            Cotiza en 30 segundos
          </span>
          <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            Arma tu Foxmart{" "}
            <span className="text-gradient-foxbyte">a tu medida</span>
          </h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Empiezas con el núcleo base incluido. Suma módulos solo si tu
            operación los necesita hoy.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            1. ¿Cuántas sedes tienes?
          </span>
          <div className="mt-1.5 inline-flex rounded-full border border-white/15 bg-black/50 p-1">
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

      {/* Núcleo incluido — Texto plano con check (Ley de similitud: no parece botón) */}
      <div className="relative mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          Incluido siempre en el núcleo base
        </p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-200">
          {CORE_MODULES.map((mod) => (
            <span key={mod.id} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              {mod.name}
            </span>
          ))}
        </div>
      </div>

      {/* Módulos activables */}
      <div className="relative mt-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          2. Módulos opcionales (toca para agregar)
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
                    : "border-white/15 bg-white/[0.03] hover:border-white/30"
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
                        : "border-slate-500"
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

      {/* Resumen visible + Cierre directo (Reconocer en vez de recordar + Pico/Final) */}
      <div className="relative mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-slate-400">
          <span>Tu selección: </span>
          <span className="font-semibold text-white">
            {branches === "1" ? "1 sede" : `${branches} sedes`} · Núcleo Base
            {selectedNames.length > 0
              ? ` + ${selectedNames.join(" + ")}`
              : ""}
          </span>
        </div>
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
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

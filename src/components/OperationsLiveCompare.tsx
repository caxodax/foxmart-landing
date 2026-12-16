"use client";

import { useEffect, useState } from "react";
import { Check, Pause, Play, X } from "lucide-react";
import { PAIN_POINTS } from "@/data/modules";
import { ModuleIcon } from "./ModuleIcon";

const AUTO_STEP_MS = 4800;

export function OperationsLiveCompare() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAutoPlay(false);
    }
  }, []);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % PAIN_POINTS.length);
    }, AUTO_STEP_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoPlay, hovered]);

  const current = PAIN_POINTS[activeIndex];
  const isRunning = autoPlay && !hovered;

  return (
    <div
      className="mt-9 grid items-stretch gap-6 lg:grid-cols-12"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Riel izquierdo: 4 momentos del día con íconos alusivos y barra de progreso */}
      <div className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#f6efe6] p-3 sm:p-4 lg:col-span-4 dark:border-white/10 dark:bg-[#0d0d0e]">
        <div className="mb-2.5 flex items-center justify-between px-2 pt-1">
          <span className="text-xs font-bold text-stone-800 dark:text-stone-200">
            Elige un momento del día
          </span>
          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            aria-label={
              autoPlay
                ? "Pausar cambio automático"
                : "Reanudar cambio automático"
            }
            className="inline-flex items-center gap-1 rounded-full border border-stone-300/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700 transition hover:border-stone-400 dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-300"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3 w-3 text-[#f26419]" aria-hidden="true" />
                <span>Auto</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-stone-500" aria-hidden="true" />
                <span>Manual</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {PAIN_POINTS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setAutoPlay(false);
                }}
                aria-pressed={active}
                className={`relative flex flex-col items-start gap-2 overflow-hidden rounded-xl border px-3 py-2.5 text-left transition sm:flex-row sm:items-center sm:gap-3 sm:px-3.5 ${
                  active
                    ? "border-[#f26419]/50 bg-white shadow-sm dark:border-[#f26419]/60 dark:bg-[#191817]"
                    : "border-transparent bg-white/55 hover:bg-white/90 dark:bg-white/[0.02] dark:hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex w-full items-center justify-between sm:w-auto">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                      active
                        ? "bg-[#f26419] text-white shadow-xs shadow-[#f26419]/30"
                        : "bg-stone-200/75 text-stone-600 dark:bg-white/10 dark:text-stone-400"
                    }`}
                  >
                    <ModuleIcon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span
                    className={`font-mono-num text-[11px] font-bold sm:hidden ${
                      active
                        ? "text-[#ea580c] dark:text-[#fb923c]"
                        : "text-stone-400 dark:text-stone-500"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <div className="min-w-0 w-full flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-extrabold text-stone-900 sm:text-sm dark:text-white">
                      {item.trigger}
                    </span>
                    <span
                      className={`font-mono-num hidden shrink-0 text-[11px] font-bold sm:inline ${
                        active
                          ? "text-[#ea580c] dark:text-[#fb923c]"
                          : "text-stone-400 dark:text-stone-500"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-0.5 hidden truncate text-[13px] font-medium text-stone-700 sm:block dark:text-stone-300">
                    {item.hint}
                  </p>
                </div>

                {active && (
                  <span
                    key={`${item.step}-${isRunning ? "run" : "hold"}`}
                    className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#f26419] ${
                      isRunning ? "animate-step-progress" : ""
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <a
          href="#capturas"
          className="mt-3 hidden items-center justify-between rounded-lg px-2 py-1 text-xs font-bold text-[#ea580c] hover:underline lg:inline-flex dark:text-[#fb923c]"
        >
          <span>Ver pantallas reales abajo</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>

      {/* Escenario visual enfrentado: ✕ Herramientas sueltas vs. ✓ Foxmart conectado */}
      <div
        key={current.step}
        className="animate-panel-in grid gap-4 sm:grid-cols-2 lg:col-span-8"
      >
        {/* TARJETA IZQUIERDA: Excel, WhatsApp y otros medios (✕ + luz roja de alerta en hover) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-300/90 bg-[#faf7f3] p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-rose-500/60 hover:shadow-[0_0_0_1px_rgba(244,63,94,0.22),0_18px_46px_-8px_rgba(244,63,94,0.30)] sm:p-6 dark:border-white/10 dark:bg-[#0d0d0e] dark:hover:border-rose-500/65 dark:hover:shadow-[0_0_0_1px_rgba(244,63,94,0.3),0_18px_48px_-8px_rgba(244,63,94,0.36)]">
          {/* Cinta superior roja de alerta al pasar el cursor */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-600 via-rose-500 to-rose-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Iluminación roja interna al pasar el cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(244,63,94,0.16),transparent_68%),radial-gradient(ellipse_85%_55%_at_50%_100%,rgba(244,63,94,0.14),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(244,63,94,0.22),transparent_68%),radial-gradient(ellipse_85%_55%_at_50%_100%,rgba(244,63,94,0.20),transparent_65%)]"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 border-b border-stone-200/90 pb-3.5 dark:border-white/10">
              <span className="inline-flex min-w-0 items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-600 transition-all duration-300 group-hover:bg-rose-500 group-hover:text-white group-hover:shadow-[0_0_12px_rgba(244,63,94,0.55)] dark:bg-rose-500/25 dark:text-rose-400">
                  <X className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                </span>
                <span className="truncate">Excel, WhatsApp y otros</span>
              </span>
              <span className="font-mono-num shrink-0 rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-700 transition-colors duration-300 group-hover:bg-rose-500/20 group-hover:text-rose-700 dark:bg-rose-500/20 dark:text-rose-300 dark:group-hover:bg-rose-500/30 dark:group-hover:text-rose-200">
                Desconectado
              </span>
            </div>

            {/* Cadena rota con íconos de herramientas sueltas y marcas ✕ */}
            <div className="relative mt-4 space-y-2.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-5 bottom-5 left-[26px] z-0 border-l-2 border-dashed border-rose-300 dark:border-rose-500/35"
              />
              {current.brokenNodes.map((node, i) => (
                <div
                  key={node.label}
                  className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-stone-200/90 bg-white px-3 py-2.5 shadow-2xs dark:border-white/10 dark:bg-[#141416]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600 dark:bg-white/10 dark:text-stone-300">
                      <ModuleIcon name={node.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[13px] font-semibold text-stone-800 dark:text-stone-200">
                      {node.label}
                    </span>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      i === 2
                        ? "bg-rose-500/12 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300"
                        : "bg-amber-500/12 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                    }`}
                  >
                    <X className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" />
                    {node.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Costo operativo en rojo con refuerzo de alerta en hover */}
          <div className="relative z-10 mt-5 rounded-xl border border-rose-500/20 bg-rose-500/[0.06] px-4 py-3.5 transition-all duration-300 group-hover:border-rose-500/50 group-hover:bg-rose-500/[0.12] dark:border-rose-500/25 dark:bg-rose-500/[0.08] dark:group-hover:border-rose-500/55 dark:group-hover:bg-rose-500/[0.16]">
            <p className="font-mono-num text-2xl font-extrabold tracking-tight text-stone-900 transition-colors duration-300 group-hover:text-rose-700 sm:text-3xl dark:text-white dark:group-hover:text-rose-300">
              {current.brokenStat}
            </p>
            <p className="mt-1 min-h-10 text-sm font-medium leading-snug text-stone-800 dark:text-stone-200">
              {current.brokenCaption}
            </p>
          </div>
        </div>

        {/* TARJETA DERECHA: Todo conectado en Foxmart por Foxbyte (transición limpia a luz esmeralda en hover) */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-800 bg-[#141416] p-5 text-white shadow-[0_20px_50px_rgba(28,25,23,0.18)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-emerald-400/75 hover:shadow-[0_0_0_1px_rgba(16,185,129,0.32),0_22px_56px_-8px_rgba(16,185,129,0.42)] sm:p-6 dark:border-white/15 dark:bg-[#18181c] dark:shadow-none dark:hover:border-emerald-400/75 dark:hover:shadow-[0_0_0_1px_rgba(16,185,129,0.35),0_22px_56px_-8px_rgba(16,185,129,0.42)]">
          {/* Cinta superior naranja sólido en reposo que cruza a esmeralda brillante al pasar el cursor */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#f26419]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Calidez naranja en reposo -> luz esmeralda de aprobación en hover sin mezclarse */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(242,100,25,0.14),transparent_70%)] transition-opacity duration-300 group-hover:opacity-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(16,185,129,0.22),transparent_68%),radial-gradient(ellipse_90%_55%_at_50%_100%,rgba(16,185,129,0.22),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src="/foxmart/foxmart-logo.png"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(242,100,25,0.4)]"
                />
                <div className="min-w-0 leading-tight">
                  <span className="block truncate text-xs font-extrabold tracking-tight text-white">
                    Foxmart
                  </span>
                  <span className="block truncate text-[11px] font-medium text-stone-300">
                    por Foxbyte
                  </span>
                </div>
              </div>
              <span className="font-mono-num inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-stone-200 transition-all duration-300 group-hover:border-emerald-400/50 group-hover:bg-emerald-500/20 group-hover:text-emerald-200 group-hover:shadow-[0_0_14px_rgba(16,185,129,0.3)]">
                <span className="relative flex h-2 w-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                En vivo
              </span>
            </div>

            {/* Cadena conectada uniforme en carbón + naranja -> aprobación esmeralda en hover */}
            <div className="relative mt-4 space-y-2.5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-6 bottom-6 left-[26px] z-0 w-[2px] bg-[#f26419]/65 transition-colors duration-300 group-hover:bg-emerald-400/80"
              />
              {current.syncedNodes.map((node, i) => (
                <div
                  key={node.label}
                  style={{ animationDelay: `${i * 75}ms` }}
                  className="animate-panel-in relative z-10 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#1c1c20] px-3 py-2.5 transition-all duration-300 group-hover:border-emerald-400/25 hover:border-emerald-400/50 hover:bg-[#1e2623]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#2a1a12] text-[#fb923c] ring-1 ring-[#f26419]/35 transition-all duration-300 group-hover:bg-[#102920] group-hover:text-emerald-300 group-hover:ring-emerald-400/45">
                      <ModuleIcon name={node.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[13px] font-semibold text-white">
                      {node.label}
                    </span>
                  </div>
                  <span className="font-mono-num inline-flex shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[11px] font-bold text-stone-100 transition-all duration-300 group-hover:border-emerald-400/35 group-hover:bg-emerald-500/18 group-hover:text-emerald-200">
                    <Check
                      className="h-2.5 w-2.5 stroke-[2.8] text-emerald-400"
                      aria-hidden="true"
                    />
                    {node.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bloque inferior coherente con naranja -> luz esmeralda de aprobación en hover */}
          <div className="relative z-10 mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#f26419]/35 bg-[#f26419]/[0.12] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(251,146,60,0.22)] transition-all duration-300 group-hover:border-emerald-400/55 group-hover:bg-emerald-500/[0.16] group-hover:shadow-[inset_0_1px_0_rgba(110,231,183,0.3)]">
            <div>
              <p className="font-mono-num animate-value-pop text-2xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-emerald-200 sm:text-3xl">
                {current.syncedStat}
              </p>
              <p className="mt-1 min-h-10 text-sm font-medium leading-snug text-stone-100">
                {current.syncedCaption}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f26419] text-white shadow-sm shadow-[#f26419]/35 transition-all duration-300 group-hover:bg-emerald-400 group-hover:text-stone-950 group-hover:shadow-[0_0_18px_rgba(16,185,129,0.6)]"
            >
              <Check className="h-4 w-4 stroke-[2.8]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

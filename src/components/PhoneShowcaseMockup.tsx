"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  MapPin,
} from "lucide-react";
import { PHONE_SHOWCASE_SLIDES, type PhoneSlideId } from "@/data/modules";

const HOURLY_BARS = [
  { hour: "10", pct: 26 },
  { hour: "11", pct: 40 },
  { hour: "12", pct: 58 },
  { hour: "13", pct: 74 },
  { hour: "14", pct: 46 },
  { hour: "15", pct: 32 },
  { hour: "16", pct: 48 },
  { hour: "17", pct: 66 },
  { hour: "18", pct: 100, peak: true },
  { hour: "19", pct: 78 },
] as const;

function PhoneScreenContent({ id }: { id: PhoneSlideId }) {
  if (id === "analytics") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
          <div>
            <p className="text-[10px] font-semibold text-stone-500">
              39 ventas hoy
            </p>
            <p className="font-mono-num text-base font-extrabold text-stone-900">
              $1,420.50
            </p>
          </div>
          <span className="font-mono-num rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
            +18% vs ayer
          </span>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-stone-900">
              Ventas por hora
            </p>
            <span className="font-mono-num text-[10px] font-semibold text-[#ea580c]">
              Pico 18h
            </span>
          </div>

          <div className="mt-2.5 grid h-20 grid-cols-10 items-end gap-1.5 px-0.5">
            {HOURLY_BARS.map((bar) => (
              <div
                key={bar.hour}
                className="flex h-full flex-col items-center justify-end gap-1"
              >
                <div className="flex h-14 w-full items-end">
                  <span
                    className={`w-full rounded-t-sm ${
                      "peak" in bar && bar.peak
                        ? "bg-[#f26419]"
                        : "bg-[#f26419]/35"
                    }`}
                    style={{ height: `${bar.pct}%` }}
                  />
                </div>
                <span className="font-mono-num text-[8px] font-semibold text-stone-400">
                  {bar.hour}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-1.5 text-[10px] text-stone-500">
            Pico 18:00 · <span className="font-mono-num font-semibold">$310.40</span>{" "}
            en 9 órdenes
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
          <p className="text-[11px] font-bold text-stone-900">
            Dónde se vendió hoy
          </p>
          <div className="mt-2 divide-y divide-stone-100 text-[11px]">
            {[
              {
                label: "Mostrador / Caja",
                meta: "21 órdenes",
                amount: "$742.00",
                dot: "bg-[#f26419]",
              },
              {
                label: "Tienda Online",
                meta: "11 órdenes",
                amount: "$418.50",
                dot: "bg-stone-900",
              },
              {
                label: "Delivery propio",
                meta: "7 órdenes",
                amount: "$260.00",
                dot: "bg-emerald-500",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-1.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${row.dot}`} />
                  <div>
                    <p className="font-bold text-stone-900">{row.label}</p>
                    <p className="text-[10px] text-stone-500">{row.meta}</p>
                  </div>
                </div>
                <span className="font-mono-num font-bold text-stone-900">
                  {row.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === "retail") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
          <div>
            <p className="font-mono-num text-[10px] font-semibold text-stone-400">
              SKU-408
            </p>
            <p className="text-xs font-extrabold text-stone-900">
              Zapatilla Urban Runner
            </p>
          </div>
          <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
            En stock · 14
          </span>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
          <p className="text-[10px] font-bold text-stone-500">Talla</p>
          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            {["39", "40", "41", "42", "43"].map((size) => (
              <span
                key={size}
                className={`font-mono-num flex h-7 items-center justify-center rounded-lg border text-[11px] font-bold ${
                  size === "41"
                    ? "border-[#f26419] bg-[#f26419] text-white"
                    : "border-stone-200 bg-stone-50 text-stone-700"
                }`}
              >
                {size}
              </span>
            ))}
          </div>

          <p className="mt-3 text-[10px] font-bold text-stone-500">Color</p>
          <div className="mt-1.5 flex items-center gap-2">
            {[
              { name: "Arena", bg: "bg-[#e7dfd3]", active: false },
              { name: "Carbón", bg: "bg-[#1c1917]", active: true },
              { name: "Terracota", bg: "bg-[#f26419]", active: false },
            ].map((color) => (
              <span
                key={color.name}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[10px] font-semibold ${
                  color.active
                    ? "border-[#f26419] bg-[#fdf6ef] text-stone-900"
                    : "border-stone-200 bg-white text-stone-600"
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${color.bg}`} />
                {color.name}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-stone-200/90 bg-white px-3 py-2">
            <p className="text-[10px] text-stone-500">Sede Centro</p>
            <p className="font-mono-num text-xs font-extrabold text-stone-900">
              8 uds
            </p>
          </div>
          <div className="rounded-xl border border-stone-200/90 bg-white px-3 py-2">
            <p className="text-[10px] text-stone-500">Sede Norte</p>
            <p className="font-mono-num text-xs font-extrabold text-stone-900">
              6 uds
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="font-mono-num text-base font-extrabold text-stone-900">
                $58.00 <span className="text-[10px] font-semibold">USD</span>
              </p>
              <p className="text-[10px] text-stone-500">Moneda local al día</p>
            </div>
            <span className="rounded-lg bg-[#f26419] px-3.5 py-2 text-[11px] font-bold text-white shadow-xs">
              + Agregar (1)
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "food") {
    return (
      <div className="space-y-2.5">
        <div className="rounded-2xl border border-stone-200/90 bg-white p-2.5 shadow-2xs">
          <div className="flex items-center justify-between px-1 pb-2">
            <span className="font-mono-num text-[11px] font-bold text-stone-900">
              Orden #1048
            </span>
            <span className="rounded bg-[#f26419]/12 px-2 py-0.5 text-[10px] font-bold text-[#ea580c]">
              En sala
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-stone-100 p-1 text-center text-[10px] font-bold">
            <span className="rounded-lg bg-white py-1 text-stone-900 shadow-2xs">
              Mesa 06
            </span>
            <span className="py-1 text-stone-500">Llevar</span>
            <span className="py-1 text-stone-500">Delivery</span>
          </div>
        </div>

        <div className="divide-y divide-stone-100 rounded-2xl border border-stone-200/90 bg-white px-3 py-1 shadow-2xs">
          {[
            {
              qty: "2×",
              item: "Smash Burger Doble",
              note: "Sin cebolla + Cheddar",
              price: "$25.00",
            },
            {
              qty: "1×",
              item: "Nachos Supremos",
              note: "Salsa picante aparte",
              price: "$8.50",
            },
            {
              qty: "2×",
              item: "Limonada Frappé",
              note: "Comanda directa a Barra",
              price: "$7.00",
            },
          ].map((line) => (
            <div
              key={line.item}
              className="flex items-start justify-between gap-2 py-2.5"
            >
              <div className="flex gap-2">
                <span className="font-mono-num rounded bg-[#f7f1e8] px-1.5 py-0.5 text-[10px] font-bold text-[#ea580c]">
                  {line.qty}
                </span>
                <div>
                  <p className="text-[11px] font-bold text-stone-900">
                    {line.item}
                  </p>
                  <p className="text-[10px] text-stone-500">{line.note}</p>
                </div>
              </div>
              <span className="font-mono-num shrink-0 text-[11px] font-bold text-stone-900">
                {line.price}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-600">Total orden</span>
            <span className="font-mono-num text-base font-extrabold text-stone-900">
              $40.50
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-center text-[11px] font-bold">
            <span className="rounded-lg bg-[#141416] py-2 text-white">
              A cocina
            </span>
            <span className="rounded-lg bg-[#f26419] py-2 text-white">
              Cobrar
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "distribution") {
    return (
      <div className="space-y-2.5">
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-stone-200/90 bg-white p-1 text-center text-[10px] font-bold shadow-2xs">
          <span className="rounded-lg bg-[#f26419] py-1.5 text-white">
            Todas (3)
          </span>
          <span className="py-1.5 text-stone-600">Centro</span>
          <span className="py-1.5 text-stone-600">Depósito</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
            <p className="text-[10px] font-semibold text-stone-500">
              Por cobrar
            </p>
            <p className="font-mono-num mt-0.5 text-sm font-extrabold text-stone-900">
              $2,480
            </p>
            <p className="mt-0.5 text-[10px] font-semibold text-[#ea580c]">
              14 cuentas activas
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-2xs">
            <p className="text-[10px] font-semibold text-stone-500">
              Cobrado hoy
            </p>
            <p className="font-mono-num mt-0.5 text-sm font-extrabold text-stone-900">
              $640
            </p>
            <p className="mt-0.5 text-[10px] font-semibold text-emerald-700">
              +4 abonos al día
            </p>
          </div>
        </div>

        <div className="divide-y divide-stone-100 rounded-2xl border border-stone-200/90 bg-white px-3 py-1 shadow-2xs">
          {[
            {
              name: "Comercial Norte",
              sub: "Abono recibido · Hoy",
              badge: "+$250",
              tone: "bg-emerald-500/12 text-emerald-700",
            },
            {
              name: "Bodegón San Luis",
              sub: "Saldo pendiente · 2 días",
              badge: "$180",
              tone: "bg-amber-500/15 text-amber-800",
            },
            {
              name: "Traslado #412",
              sub: "Depósito → Sede Norte",
              badge: "48 uds",
              tone: "bg-stone-100 text-stone-700",
            },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-2 py-2.5"
            >
              <div>
                <p className="text-[11px] font-bold text-stone-900">
                  {row.name}
                </p>
                <p className="text-[10px] text-stone-500">{row.sub}</p>
              </div>
              <span
                className={`font-mono-num shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${row.tone}`}
              >
                {row.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
        <span className="font-mono-num text-[11px] font-bold text-stone-900">
          Despacho y flota
        </span>
        <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
          3 en ruta
        </span>
      </div>

      <div className="rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-2xs">
        <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
          <div>
            <p className="font-mono-num text-xs font-extrabold text-stone-900">
              Pedido #2049
            </p>
            <p className="text-[10px] text-stone-500">Pago confirmado</p>
          </div>
          <span className="font-mono-num text-xs font-extrabold text-stone-900">
            $64.00
          </span>
        </div>

        <div className="mt-3 space-y-2.5 text-[11px]">
          {[
            { label: "Confirmado y pagado", time: "18:12", state: "done" },
            { label: "Empacado en tienda", time: "18:19", state: "done" },
            {
              label: "Repartidor en camino · 8 min",
              time: "En ruta",
              state: "active",
            },
            { label: "Entregado en puerta", time: "—", state: "pending" },
          ].map((step) => (
            <div
              key={step.label}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                {step.state === "done" && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                )}
                {step.state === "active" && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f26419] text-white">
                    <Circle className="h-2 w-2 fill-current" aria-hidden="true" />
                  </span>
                )}
                {step.state === "pending" && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-stone-300 bg-stone-50" />
                )}
                <span
                  className={
                    step.state === "pending"
                      ? "text-stone-400"
                      : step.state === "active"
                        ? "font-bold text-[#ea580c]"
                        : "font-semibold text-stone-800"
                  }
                >
                  {step.label}
                </span>
              </div>
              <span className="font-mono-num shrink-0 text-[10px] font-semibold text-stone-400">
                {step.time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-stone-200/90 bg-white px-3.5 py-2.5 shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#f7f1e8] text-[#ea580c]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-bold text-stone-900">
              Carlos R. · Flota propia
            </p>
            <p className="text-[10px] text-stone-500">
              Autogestión sin saturar tu chat
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PhoneShowcaseMockup({
  activeIndex,
  onSelect,
  onPrev,
  onNext,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const current = PHONE_SHOWCASE_SLIDES[activeIndex];
  const tabs = ["Ventas", "Catálogo", "Pedidos", "Resumen"] as const;

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Vista anterior del teléfono"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 shadow-xs transition hover:border-[#f26419] hover:bg-[#f26419] hover:text-white sm:flex dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200 dark:hover:border-[#f26419] dark:hover:bg-[#f26419]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Chasis del teléfono con pantalla nítida estilo Foxmart */}
        <div className="w-[280px] max-w-full shrink-0 overflow-hidden rounded-[40px] border-[7px] border-[#1c1917] bg-[#f8f5f0] text-stone-900 shadow-[0_28px_65px_rgba(28,25,23,0.18)] sm:w-[308px] dark:border-[#2e2c2a] dark:shadow-[0_28px_70px_rgba(0,0,0,0.65)]">
          {/* Barra de estado */}
          <div className="flex items-center justify-between border-b border-stone-200/70 bg-white px-5 pt-2.5 pb-2">
            <span className="font-mono-num text-[11px] font-bold text-stone-900">
              9:41
            </span>
            <span
              aria-hidden="true"
              className="h-4 w-20 rounded-full bg-[#141416]"
            />
            <span className="font-mono-num text-[10px] font-bold text-stone-600">
              100%
            </span>
          </div>

          {/* Cuerpo fijo para salto 0px entre vistas */}
          <div
            key={current.id}
            className="animate-panel-in h-[424px] overflow-hidden p-3"
          >
            <PhoneScreenContent id={current.id} />
          </div>

          {/* Barra inferior de la app */}
          <div className="grid grid-cols-4 border-t border-stone-200 bg-white px-2 py-2.5 text-center text-[10px] font-bold">
            {tabs.map((tab) => (
              <span
                key={tab}
                className={
                  tab === current.activeTab ? "text-[#ea580c]" : "text-stone-400"
                }
              >
                {tab}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Siguiente vista del teléfono"
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 shadow-xs transition hover:border-[#f26419] hover:bg-[#f26419] hover:text-white sm:flex dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200 dark:hover:border-[#f26419] dark:hover:bg-[#f26419]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Pie del carrusel debajo del teléfono */}
      <div className="mt-4 flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Vista anterior del teléfono"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 sm:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="font-mono-num text-xs font-bold text-stone-700 dark:text-stone-300">
            0{activeIndex + 1} / 0{PHONE_SHOWCASE_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={onNext}
            aria-label="Siguiente vista del teléfono"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 sm:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-stone-200"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-1 text-base font-extrabold text-stone-900 dark:text-white">
          {current.title}
        </p>
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-stone-800 dark:text-stone-200">
          {current.caption}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          {PHONE_SHOWCASE_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Ver ${slide.title}`}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? "w-6 bg-[#f26419]"
                  : "w-1.5 bg-stone-300 hover:bg-stone-400 dark:bg-white/25 dark:hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

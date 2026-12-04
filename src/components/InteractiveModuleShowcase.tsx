"use client";

import { useState } from "react";
import { Check, Clock, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { ALL_SHOWCASE_MODULES } from "@/data/modules";
import { ModuleIcon } from "./ModuleIcon";

function ModulePreviewPanel({ moduleId }: { moduleId: string }) {
  if (moduleId === "storefront") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Tienda y app · tu-negocio.com
          </span>
          <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-300">
            0% comisión
          </span>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-xs font-semibold text-[#fb923c]">
            Datos de Pago Móvil listos para copiar
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-black/40 p-2.5">
              <span className="text-[11px] text-stone-400">Banco</span>
              <p className="font-semibold text-white">Banesco (0134)</p>
            </div>
            <div className="rounded-lg bg-black/40 p-2.5">
              <span className="text-[11px] text-stone-400">Total en Bs.</span>
              <p className="font-mono-num font-bold text-amber-300">
                Bs. 18.487,00
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-200">
            <span>Pedido #2049 confirmado</span>
            <span>Rastreo activo</span>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === "pos") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Turno de caja #18 · Abierto
          </span>
          <span className="text-xs text-stone-400">Cajero: Andrea M.</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="text-[11px] text-stone-400">Efectivo USD</span>
            <p className="font-mono-num mt-1 text-base font-bold text-white">
              $480.00
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="text-[11px] text-stone-400">Pago Móvil</span>
            <p className="font-mono-num mt-1 text-base font-bold text-[#fb923c]">
              Bs. 166.383
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="text-[11px] text-stone-400">Punto</span>
            <p className="font-mono-num mt-1 text-base font-bold text-emerald-300">
              Bs. 83.191
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-stone-300">
          <span>Arqueo automático al cierre</span>
          <span className="font-semibold text-emerald-400">Cuadrado</span>
        </div>
      </div>
    );
  }

  if (moduleId === "inventory") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Existencias por sucursal
          </span>
          <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-300">
            1 alerta activa
          </span>
        </div>
        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04] px-4">
          {[
            { sede: "Sede Centro", stock: "142 uds", status: "Óptimo", ok: true },
            { sede: "Sede Este", stock: "6 uds", status: "Stock bajo", ok: false },
            { sede: "Depósito", stock: "410 uds", status: "Disponible", ok: true },
          ].map((row) => (
            <div
              key={row.sede}
              className="flex items-center justify-between py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold text-white">{row.sede}</p>
                <p className="font-mono-num text-[11px] text-stone-400">
                  {row.stock}
                </p>
              </div>
              <span
                className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                  row.ok
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-rose-500/20 text-rose-300"
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (moduleId === "food-service") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Pantalla de comandas · Cocina
          </span>
          <span className="font-mono-num inline-flex items-center gap-1 text-xs font-medium text-[#fb923c]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Promedio: 7 min
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#f26419]/45 bg-[#f26419]/15 p-3.5 text-xs">
            <div className="flex justify-between font-bold text-white">
              <span>#1048 · Mesa 4</span>
              <span className="font-mono-num text-[#fdba74]">04:12</span>
            </div>
            <ul className="mt-2 space-y-1 text-stone-200">
              <li>2× Burger Doble (sin cebolla)</li>
              <li>1× Papas Cheddar + Tocineta</li>
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/15 p-3.5 text-xs">
            <div className="flex justify-between font-bold text-white">
              <span>#1047 · Delivery</span>
              <span className="text-emerald-300">Listo</span>
            </div>
            <ul className="mt-2 space-y-1 text-stone-200">
              <li>1× Combo Familiar x4</li>
              <li>4× Bebidas</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === "delivery") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Despacho y repartidores
          </span>
          <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-semibold text-emerald-300">
            3 en ruta
          </span>
        </div>
        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04] px-4">
          <div className="flex items-center justify-between py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#fb923c]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Carlos R. · Orden #1046</p>
                <p className="text-[11px] text-stone-400">
                  Llegada estimada en 8 min
                </p>
              </div>
            </div>
            <span className="font-semibold text-[#fb923c]">En camino</span>
          </div>
          <div className="flex items-center justify-between py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <PackageCheck
                className="h-4 w-4 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-white">Luis V. · Orden #1042</p>
                <p className="text-[11px] text-stone-400">Entregado hace 4 min</p>
              </div>
            </div>
            <span className="font-semibold text-emerald-300">Completado</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-semibold text-white">
          Créditos, proveedores y nómina
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Saldos al día
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <span className="text-[11px] text-stone-400">Por cobrar a clientes</span>
          <p className="font-mono-num mt-1 text-lg font-bold text-white">
            $1,840.00
          </p>
          <p className="mt-0.5 text-[11px] text-emerald-400">
            12 cuentas con abonos
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <span className="text-[11px] text-stone-400">Por pagar a proveedores</span>
          <p className="font-mono-num mt-1 text-lg font-bold text-white">
            $620.00
          </p>
          <p className="mt-0.5 text-[11px] text-[#fb923c]">
            2 facturas esta semana
          </p>
        </div>
      </div>
      <p className="text-xs text-stone-400">
        Recibos de nómina y comisiones por vendedor calculados en el mismo cierre.
      </p>
    </div>
  );
}

export function InteractiveModuleShowcase() {
  const [activeId, setActiveId] = useState(ALL_SHOWCASE_MODULES[0].id);
  const current =
    ALL_SHOWCASE_MODULES.find((m) => m.id === activeId) ??
    ALL_SHOWCASE_MODULES[0];

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2">
        {ALL_SHOWCASE_MODULES.map((mod) => {
          const active = mod.id === activeId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveId(mod.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-[#f26419] text-white shadow-md shadow-[#f26419]/25"
                  : "border border-stone-200 bg-[#faf8f5] text-stone-700 hover:border-stone-300 hover:bg-stone-100 hover:text-stone-950 dark:border-white/12 dark:bg-white/[0.04] dark:text-stone-300 dark:hover:text-white"
              }`}
            >
              <ModuleIcon name={mod.icon} className="h-4 w-4" />
              {mod.tabLabel}
            </button>
          );
        })}
      </div>

      <div
        key={current.id}
        className="animate-panel-in mt-7 grid items-center gap-8 rounded-2xl border border-stone-200 bg-[#faf8f5] p-6 sm:p-8 lg:grid-cols-12 dark:border-white/10 dark:bg-[#0d0d0e]"
      >
        <div className="lg:col-span-6">
          <span className="inline-block rounded-md bg-orange-100 px-2.5 py-1 text-xs font-bold text-[#ea580c] dark:bg-[#f26419]/20 dark:text-[#fb923c]">
            {current.badge}
          </span>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl dark:text-white">
            {current.name}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
            {current.description}
          </p>

          <ul className="mt-5 space-y-2.5">
            {current.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-stone-800 dark:text-stone-200"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f26419]/15 text-[#ea580c] dark:bg-[#f26419]/25 dark:text-[#fb923c]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-stone-900/10 bg-[#141416] p-5 shadow-xl sm:p-6 dark:border-white/12 dark:bg-[#18181c]">
            <ModulePreviewPanel moduleId={current.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

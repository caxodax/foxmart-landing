"use client";

import { useState } from "react";
import { CheckCircle2, Clock, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { ALL_SHOWCASE_MODULES } from "@/data/modules";
import { ModuleIcon } from "./ModuleIcon";

function ModulePreviewPanel({ moduleId }: { moduleId: string }) {
  if (moduleId === "storefront") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Tienda y App · tu-negocio.com
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            0% comisión
          </span>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#fb923c]">
            Checkout · Pago Móvil integrado
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-black/40 p-2.5">
              <span className="text-[10px] text-slate-400">Banco</span>
              <p className="font-semibold text-white">Banesco (0134)</p>
            </div>
            <div className="rounded-lg bg-black/40 p-2.5">
              <span className="text-[10px] text-slate-400">Monto en Bs.</span>
              <p className="font-semibold tabular-nums text-amber-300">
                Bs. 18.487,00
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
            <span>Pedido #2049 · Confirmado</span>
            <span className="font-semibold">Rastreo en vivo →</span>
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
            Turno de Caja #18 · Abierto
          </span>
          <span className="rounded-full bg-[#f26419]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#fdba74]">
            Cajero: Andrea M.
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="text-[10px] text-slate-400">Efectivo USD</span>
            <p className="mt-1 text-base font-bold tabular-nums text-white">
              $480.00
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="text-[10px] text-slate-400">Pago Móvil</span>
            <p className="mt-1 text-base font-bold tabular-nums text-[#fb923c]">
              Bs. 166.383
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <span className="text-[10px] text-slate-400">Punto / Tarjeta</span>
            <p className="mt-1 text-base font-bold tabular-nums text-emerald-300">
              Bs. 83.191
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-slate-300">
          <span>Arqueo automático al cierre</span>
          <span className="font-semibold text-emerald-400">Sin descuadres</span>
        </div>
      </div>
    );
  }

  if (moduleId === "inventory") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Multi-sucursal · 3 Sedes conectadas
          </span>
          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            1 alerta de stock
          </span>
        </div>
        {[
          { sede: "Sede Centro", stock: "142 uds", status: "Óptimo", ok: true },
          { sede: "Sede Este", stock: "6 uds", status: "Stock bajo", ok: false },
          { sede: "Depósito", stock: "410 uds", status: "Disponible", ok: true },
        ].map((row) => (
          <div
            key={row.sede}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs"
          >
            <div>
              <p className="font-semibold text-white">{row.sede}</p>
              <p className="text-[11px] tabular-nums text-slate-400">
                {row.stock}
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                row.ok
                  ? "bg-emerald-500/15 text-emerald-300"
                  : "bg-rose-500/15 text-rose-300"
              }`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (moduleId === "food-service") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="text-xs font-semibold text-white">
            Cocina en vivo · Tickets activos
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] tabular-nums text-[#fb923c]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Promedio: 7 min
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#f26419]/40 bg-[#f26419]/15 p-3 text-xs">
            <div className="flex justify-between font-bold text-white">
              <span>#1048 · Mesa 4</span>
              <span className="tabular-nums text-[#fdba74]">04:12</span>
            </div>
            <ul className="mt-2 space-y-1 text-slate-200">
              <li>2× Burger Doble (sin cebolla)</li>
              <li>1× Papas Cheddar + Tocineta</li>
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
            <div className="flex justify-between font-bold text-white">
              <span>#1047 · Delivery</span>
              <span className="text-emerald-300">Listo</span>
            </div>
            <ul className="mt-2 space-y-1 text-slate-200">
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
            Flota Delivery · Despacho activo
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            3 motorizados en ruta
          </span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-[#fb923c]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Carlos R. · Pedido #1046</p>
                <p className="text-[11px] text-slate-400">En ruta · ETA 8 min</p>
              </div>
            </div>
            <span className="rounded-full bg-[#f26419]/20 px-2.5 py-0.5 text-[11px] text-[#fdba74]">
              En camino
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center gap-2.5">
              <PackageCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">Luis V. · Pedido #1042</p>
                <p className="text-[11px] text-slate-400">Entregado hace 4 min</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] text-emerald-300">
              Completado
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-semibold text-white">
          Créditos y Proveedores · Multimoneda
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Saldos al día
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <span className="text-[10px] text-slate-400">Por cobrar a clientes</span>
          <p className="mt-1 text-lg font-bold tabular-nums text-white">
            $1,840.00
          </p>
          <p className="mt-0.5 text-[11px] text-emerald-400">12 clientes con abonos</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <span className="text-[10px] text-slate-400">Por pagar a proveedores</span>
          <p className="mt-1 text-lg font-bold tabular-nums text-white">
            $620.00
          </p>
          <p className="mt-0.5 text-[11px] text-[#fb923c]">2 facturas próximas</p>
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-slate-300">
        Nómina y comisiones por vendedor calculadas automáticamente.
      </div>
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
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-gradient-foxmart text-white shadow-lg shadow-[#ea580c]/25"
                  : "bg-white text-[#1e293b] shadow-sm ring-1 ring-orange-200/70 hover:text-[#ea580c]"
              }`}
            >
              <ModuleIcon name={mod.icon} className="h-4 w-4" />
              {mod.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid items-center gap-8 rounded-3xl border border-orange-200/70 bg-white p-6 shadow-[0_20px_56px_rgba(40,40,50,0.08)] sm:p-9 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold text-[#ea580c]">
            {current.badge}
          </span>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#09090b] sm:text-3xl">
            {current.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#ea580c]">
            {current.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
            {current.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {current.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-[#1e293b]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#f26419]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-white/10 bg-[#0b0b0f] p-5 shadow-2xl">
            <ModulePreviewPanel moduleId={current.id} />
          </div>
        </div>
      </div>
    </div>
  );
}

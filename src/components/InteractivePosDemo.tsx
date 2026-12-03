"use client";

import { useState } from "react";
import { Check, Minus, Plus, RefreshCw, Sparkles, Trash2, Utensils } from "lucide-react";

const DEMO_PRODUCTS = [
  { id: "combo", name: "Combo Doble Smash", priceUsd: 12.5, tag: "Cocina" },
  { id: "latte", name: "Iced Caramel Latte", priceUsd: 4.5, tag: "Barra" },
  { id: "tequeno", name: "Ración Tequeños x6", priceUsd: 6.0, tag: "Cocina" },
];

const PAYMENT_METHODS = ["Pago Móvil", "Efectivo USD", "Mixto Bs/USD"] as const;

function formatBs(amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  const [intPart, decPart] = safe.toFixed(2).split(".");
  const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${groupedInt},${decPart}`;
}

export function InteractivePosDemo() {
  const [rateInput, setRateInput] = useState("924.35");
  const parsedRate = Number.parseFloat(rateInput.replace(",", "."));
  const bcvRate = Number.isFinite(parsedRate) && parsedRate >= 0 ? parsedRate : 0;

  const [cart, setCart] = useState<Record<string, number>>({
    combo: 1,
    latte: 1,
  });
  const [payment, setPayment] =
    useState<(typeof PAYMENT_METHODS)[number]>("Pago Móvil");
  const [orderSent, setOrderSent] = useState(false);

  const addItem = (id: string) => {
    setOrderSent(false);
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const removeItem = (id: string) => {
    setOrderSent(false);
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const clearCart = () => {
    setOrderSent(false);
    setCart({});
  };

  const totalUsd = DEMO_PRODUCTS.reduce(
    (sum, item) => sum + item.priceUsd * (cart[item.id] ?? 0),
    0,
  );
  const totalBs = totalUsd * bcvRate;
  const itemCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div id="simulador" className="scroll-mt-24 relative mx-auto mt-12 max-w-4xl">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-[#ea580c]/25 via-[#f26419]/15 to-[#fbbf24]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#11111a]/95 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-medium text-slate-300">
              Pruébalo aquí: toca un producto → elige pago → cobra en Cocina
            </span>
          </div>

          <label className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
            <RefreshCw className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Tasa BCV: Bs.</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              value={rateInput}
              onChange={(e) => {
                setOrderSent(false);
                setRateInput(e.target.value);
              }}
              aria-label="Editar tasa BCV en bolívares"
              className="w-20 rounded-md border border-emerald-400/30 bg-black/40 px-1.5 py-0.5 text-right text-xs font-bold tabular-nums text-white transition focus:border-emerald-300 focus:outline-none"
            />
          </label>
        </div>

        <div className="grid gap-0 md:grid-cols-12">
          <div className="border-b border-white/10 p-5 md:col-span-7 md:border-b-0 md:border-r">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#fb923c]">
              1. Toca un producto para sumarlo
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {DEMO_PRODUCTS.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addItem(item.id)}
                    className="group relative flex flex-col justify-between rounded-2xl bg-white/[0.04] p-3.5 text-left ring-1 ring-white/10 transition hover:bg-[#f26419]/15 hover:ring-[#f26419]"
                  >
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        {item.tag}
                      </span>
                      <p className="mt-1.5 text-sm font-semibold text-white">
                        {item.name}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold tabular-nums text-[#fb923c]">
                          ${item.priceUsd.toFixed(2)}
                        </p>
                        <p className="text-[10px] tabular-nums text-slate-400">
                          Bs. {formatBs(item.priceUsd * bcvRate)}
                        </p>
                      </div>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-[#f26419]">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    {qty > 0 && (
                      <span className="bg-gradient-foxmart absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold tabular-nums text-white shadow">
                        {qty}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#fb923c]">
                2. Elige método de pago
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => {
                      setPayment(method);
                      setOrderSent(false);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      payment === method
                        ? "bg-[#f26419]/25 text-white ring-1 ring-[#f26419]"
                        : "bg-white/[0.03] text-slate-300 ring-1 ring-white/10 hover:ring-white/30"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-black/35 p-5 md:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Resumen ({itemCount} {itemCount === 1 ? "item" : "items"})
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs text-[#fb923c]">{payment}</span>
                  {itemCount > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      title="Vaciar orden"
                      className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-300 ring-1 ring-white/10 transition hover:text-rose-300 hover:ring-rose-400/40"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      Vaciar
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-3 space-y-2 border-b border-white/10 pb-3 text-xs">
                {itemCount === 0 ? (
                  <p className="py-2 text-center text-slate-500">
                    Orden vacía. Toca un producto para comenzar.
                  </p>
                ) : (
                  DEMO_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 text-slate-300"
                    >
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => removeItem(p.id)}
                          aria-label={`Quitar uno de ${p.name}`}
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/15 transition hover:text-rose-300 hover:ring-rose-400/50"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span>
                          {cart[p.id]}× {p.name}
                        </span>
                      </div>
                      <span className="font-medium tabular-nums text-white">
                        ${(p.priceUsd * (cart[p.id] ?? 0)).toFixed(2)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-xs text-slate-400">Total a cobrar</span>
                <div className="text-right">
                  <p className="text-2xl font-extrabold tabular-nums text-white">
                    ${totalUsd.toFixed(2)}
                  </p>
                  <p className="text-xs font-medium tabular-nums text-[#fb923c]">
                    Bs. {formatBs(totalBs)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              {orderSent ? (
                <div className="rounded-2xl bg-emerald-500/10 p-3 text-xs text-emerald-200 ring-1 ring-emerald-500/30">
                  <div className="flex items-center gap-2 font-semibold text-emerald-300">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Orden #1048 cobrada y enviada a Cocina
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-emerald-200/80">
                    <Utensils className="h-3 w-3" aria-hidden="true" />
                    Stock descontado al instante · Toca otro producto para
                    probar.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={itemCount === 0}
                  onClick={() => setOrderSent(true)}
                  className="bg-gradient-foxmart flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#ea580c]/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {itemCount === 0
                    ? "Agrega un producto para cobrar"
                    : "Cobrar y enviar a Cocina"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

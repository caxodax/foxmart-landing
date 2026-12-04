"use client";

import { useState } from "react";
import { Check, Minus, Plus, Trash2 } from "lucide-react";

const DEMO_PRODUCTS = [
  { id: "combo", name: "Combo Doble Smash", priceUsd: 12.5, area: "Cocina" },
  { id: "latte", name: "Iced Caramel Latte", priceUsd: 4.5, area: "Barra" },
  { id: "tequeno", name: "Ración de Tequeños x6", priceUsd: 6.0, area: "Cocina" },
];

const PAYMENT_METHODS = ["Pago Móvil", "Efectivo USD", "Mixto Bs / USD"] as const;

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
    <div id="simulador" className="scroll-mt-24 mt-10">
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_20px_50px_rgba(28,25,23,0.08)] dark:border-white/12 dark:bg-[#141416] dark:shadow-none">
        {/* Cabecera de terminal real (sin semáforos falsos de Mac) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-stone-50/80 px-5 py-3 dark:border-white/10 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2.5 text-xs text-stone-600 dark:text-stone-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-semibold text-stone-900 dark:text-white">
              Caja Principal
            </span>
            <span className="text-stone-400 dark:text-stone-500">/</span>
            <span>Toca un plato o edita la tasa para probar el cobro</span>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300">
            <span>Tasa BCV (Bs/$):</span>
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
              className="font-mono-num w-24 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-right text-xs font-semibold text-stone-900 transition focus:border-[#f26419] focus:outline-none dark:border-white/20 dark:bg-[#0d0d0e] dark:text-white"
            />
          </label>
        </div>

        <div className="grid md:grid-cols-12">
          {/* Izquierda: Catálogo rápido en filas limpias */}
          <div className="border-b border-stone-200 p-5 sm:p-6 md:col-span-7 md:border-b-0 md:border-r dark:border-white/10">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-semibold text-stone-900 dark:text-white">
                Productos rápidos
              </p>
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Toca para sumar
              </span>
            </div>

            <div className="mt-3 divide-y divide-stone-200/80 border-y border-stone-200/80 dark:divide-white/10 dark:border-white/10">
              {DEMO_PRODUCTS.map((item) => {
                const qty = cart[item.id] ?? 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addItem(item.id)}
                    className="group flex w-full items-center justify-between gap-3 py-3.5 text-left transition hover:bg-stone-50 px-2 -mx-2 rounded-lg dark:hover:bg-white/[0.04]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-stone-900 dark:text-white">
                          {item.name}
                        </span>
                        {qty > 0 && (
                          <span className="font-mono-num rounded bg-[#f26419]/12 px-1.5 py-0.5 text-xs font-bold text-[#ea580c] dark:bg-[#f26419]/20 dark:text-[#fb923c]">
                            ×{qty}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        Envía comanda a {item.area}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <p className="font-mono-num text-sm font-bold text-stone-900 dark:text-white">
                          ${item.priceUsd.toFixed(2)}
                        </p>
                        <p className="font-mono-num text-xs text-stone-500 dark:text-stone-400">
                          Bs. {formatBs(item.priceUsd * bcvRate)}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-700 transition group-hover:border-[#f26419] group-hover:bg-[#f26419] group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-stone-200">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <p className="text-xs font-medium text-stone-600 dark:text-stone-400">
                Método de cobro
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
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      payment === method
                        ? "bg-stone-900 text-white dark:bg-white dark:text-stone-950"
                        : "border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-white/15 dark:bg-transparent dark:text-stone-300 dark:hover:border-white/30"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Derecha: Recibo / Ticket térmico vivo */}
          <div className="flex flex-col justify-between bg-[#faf8f5] p-5 sm:p-6 md:col-span-5 dark:bg-[#0d0d0e]/70">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono-num text-xs font-bold text-stone-900 dark:text-white">
                    Ticket #1048
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {payment}
                  </p>
                </div>
                {itemCount > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-stone-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-stone-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Vaciar
                  </button>
                )}
              </div>

              <div className="mt-4 space-y-2.5 border-y border-dashed border-stone-300 py-3.5 text-xs dark:border-white/15">
                {itemCount === 0 ? (
                  <p className="py-3 text-center text-stone-500 dark:text-stone-400">
                    Sin productos en la cuenta. Selecciona uno a la izquierda.
                  </p>
                ) : (
                  DEMO_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 text-stone-700 dark:text-stone-300">
                        <button
                          type="button"
                          onClick={() => removeItem(p.id)}
                          aria-label={`Quitar uno de ${p.name}`}
                          className="flex h-5 w-5 items-center justify-center rounded border border-stone-300 bg-white text-stone-600 transition hover:border-rose-400 hover:text-rose-600 dark:border-white/20 dark:bg-white/5 dark:text-stone-300"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span>
                          <strong className="font-mono-num">{cart[p.id]}×</strong>{" "}
                          {p.name}
                        </span>
                      </div>
                      <span className="font-mono-num font-semibold text-stone-900 dark:text-white">
                        ${(p.priceUsd * (cart[p.id] ?? 0)).toFixed(2)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  Total a cobrar ({itemCount})
                </span>
                <div className="text-right">
                  <p className="font-mono-num text-2xl font-bold text-stone-900 dark:text-white">
                    ${totalUsd.toFixed(2)}
                  </p>
                  <p className="font-mono-num text-xs font-semibold text-[#ea580c] dark:text-[#fb923c]">
                    Bs. {formatBs(totalBs)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              {orderSent ? (
                <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-900 dark:border-emerald-500/30 dark:text-emerald-200">
                  <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Cuenta #1048 cobrada y enviada a cocina
                  </div>
                  <p className="mt-1 text-emerald-700 dark:text-emerald-200/80">
                    Inventario descontado al instante. Suma otro plato para
                    volver a probar.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={itemCount === 0}
                  onClick={() => setOrderSent(true)}
                  className="w-full rounded-xl bg-[#f26419] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {itemCount === 0
                    ? "Selecciona un producto para cobrar"
                    : "Cobrar y enviar a cocina"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

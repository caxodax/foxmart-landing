"use client";

import { useState } from "react";
import { Check, Coffee, Minus, Plus, Receipt, Trash2, Utensils } from "lucide-react";

const DEMO_PRODUCTS = [
  {
    id: "combo",
    name: "Combo Doble Smash",
    priceUsd: 12.5,
    area: "Cocina",
    kind: "food" as const,
  },
  {
    id: "latte",
    name: "Iced Caramel Latte",
    priceUsd: 4.5,
    area: "Barra",
    kind: "drink" as const,
  },
  {
    id: "tequeno",
    name: "Ración de Tequeños x6",
    priceUsd: 6.0,
    area: "Cocina",
    kind: "food" as const,
  },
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
      {/* Pedestal cálido que da volumen físico al terminal */}
      <div className="rounded-3xl border border-orange-200/70 bg-gradient-to-b from-orange-100/60 via-stone-200/35 to-stone-200/20 p-2 sm:p-3.5 shadow-[0_24px_60px_rgba(28,25,23,0.09)] dark:border-white/10 dark:from-white/[0.06] dark:via-white/[0.03] dark:to-white/[0.01] dark:shadow-none">
        <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-white/12 dark:bg-[#141416]">
          {/* Cabecera de terminal */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-[#141416] px-5 py-3 text-white dark:border-white/10 dark:bg-[#0d0d0e]">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
              <span className="font-bold tracking-tight">Caja Principal</span>
              <span className="text-stone-500">|</span>
              <span className="text-stone-300">
                Suma productos o cambia la tasa BCV para probar en vivo
              </span>
            </div>

            <label className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-stone-200">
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
                className="font-mono-num w-20 rounded bg-black/50 px-2 py-0.5 text-right text-xs font-bold text-[#fb923c] transition focus:bg-black focus:text-white focus:outline-none"
              />
            </label>
          </div>

          <div className="grid md:grid-cols-12">
            {/* Izquierda: Mostrador táctil */}
            <div className="border-b border-stone-200 p-5 sm:p-6 md:col-span-7 md:border-b-0 md:border-r dark:border-white/10">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-bold text-stone-900 dark:text-white">
                  Mostrador rápido
                </p>
                <span className="text-xs font-medium text-[#ea580c] dark:text-[#fb923c]">
                  Toca cualquier fila para sumar
                </span>
              </div>

              <div className="mt-3.5 space-y-2">
                {DEMO_PRODUCTS.map((item) => {
                  const qty = cart[item.id] ?? 0;
                  const Icon = item.kind === "drink" ? Coffee : Utensils;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => addItem(item.id)}
                      className={`group flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all duration-150 active:scale-[0.99] ${
                        qty > 0
                          ? "border-[#f26419]/45 bg-orange-50/55 shadow-sm dark:border-[#f26419]/50 dark:bg-[#f26419]/[0.09]"
                          : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/70 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/25"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                            qty > 0
                              ? "bg-[#f26419] text-white shadow-sm shadow-[#f26419]/30"
                              : "bg-stone-100 text-stone-600 group-hover:bg-orange-100 group-hover:text-[#ea580c] dark:bg-white/10 dark:text-stone-300"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-bold text-stone-900 dark:text-white">
                              {item.name}
                            </span>
                            {qty > 0 && (
                              <span className="font-mono-num rounded-md bg-[#f26419] px-1.5 py-0.5 text-[11px] font-bold text-white">
                                ×{qty}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            Comanda directa a {item.area}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <div className="text-right">
                          <p className="font-mono-num text-sm font-bold text-stone-900 dark:text-white">
                            ${item.priceUsd.toFixed(2)}
                          </p>
                          <p className="font-mono-num text-xs text-stone-500 dark:text-stone-400">
                            Bs. {formatBs(item.priceUsd * bcvRate)}
                          </p>
                        </div>
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-700 transition group-hover:border-[#f26419] group-hover:bg-[#f26419] group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-stone-200">
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-stone-600 dark:text-stone-400">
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
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                        payment === method
                          ? "bg-[#f26419] text-white shadow-sm shadow-[#f26419]/25"
                          : "border border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300 hover:bg-white dark:border-white/15 dark:bg-white/[0.03] dark:text-stone-300 dark:hover:border-white/30"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Derecha: Recibo físico elevado sobre bandeja */}
            <div className="bg-[#f3efe9] p-4 sm:p-6 md:col-span-5 dark:bg-[#0d0d0e]">
              <div className="flex h-full flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-5 shadow-[0_12px_28px_rgba(28,25,23,0.08)] dark:border-white/12 dark:bg-[#18181b]">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Receipt
                        className="h-4 w-4 text-[#ea580c] dark:text-[#fb923c]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-mono-num text-xs font-bold text-stone-900 dark:text-white">
                          RECIBO #1048
                        </p>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400">
                          {payment}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          orderSent
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-orange-100 text-[#ea580c] dark:bg-[#f26419]/20 dark:text-[#fb923c]"
                        }`}
                      >
                        {orderSent ? "En cocina" : "Abierto"}
                      </span>
                      {itemCount > 0 && (
                        <button
                          type="button"
                          onClick={clearCart}
                          title="Vaciar cuenta"
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-stone-500 transition hover:bg-rose-50 hover:text-rose-600 dark:text-stone-400 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          Vaciar
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 border-y-2 border-dashed border-stone-200 py-3.5 text-xs dark:border-white/15">
                    {itemCount === 0 ? (
                      <p className="py-4 text-center text-stone-500 dark:text-stone-400">
                        Cuenta vacía. Toca un producto del mostrador.
                      </p>
                    ) : (
                      DEMO_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map(
                        (p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between gap-2"
                          >
                            <div className="flex items-center gap-2 text-stone-700 dark:text-stone-300">
                              <button
                                type="button"
                                onClick={() => removeItem(p.id)}
                                aria-label={`Quitar uno de ${p.name}`}
                                className="flex h-5 w-5 items-center justify-center rounded border border-stone-300 bg-stone-50 text-stone-600 transition hover:border-rose-400 hover:bg-rose-50 hover:text-rose-600 dark:border-white/20 dark:bg-white/5 dark:text-stone-300"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span>
                                <strong className="font-mono-num">
                                  {cart[p.id]}×
                                </strong>{" "}
                                {p.name}
                              </span>
                            </div>
                            <span className="font-mono-num font-semibold text-stone-900 dark:text-white">
                              ${(p.priceUsd * (cart[p.id] ?? 0)).toFixed(2)}
                            </span>
                          </div>
                        ),
                      )
                    )}
                  </div>

                  <div
                    key={`${totalUsd}-${rateInput}`}
                    className="animate-value-pop mt-4 flex items-baseline justify-between"
                  >
                    <span className="text-xs font-semibold text-stone-600 dark:text-stone-400">
                      Total ({itemCount})
                    </span>
                    <div className="text-right">
                      <p className="font-mono-num text-2xl font-extrabold text-stone-900 dark:text-white">
                        ${totalUsd.toFixed(2)}
                      </p>
                      <p className="font-mono-num text-xs font-bold text-[#ea580c] dark:text-[#fb923c]">
                        Bs. {formatBs(totalBs)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  {orderSent ? (
                    <div className="animate-panel-in rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-900 dark:border-emerald-500/30 dark:text-emerald-200">
                      <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Comanda #1048 en pantalla de cocina
                      </div>
                      <p className="mt-1 text-emerald-700 dark:text-emerald-200/80">
                        Stock descontado en vivo. Toca otro plato para seguir
                        probando.
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={itemCount === 0}
                      onClick={() => setOrderSent(true)}
                      className="w-full rounded-xl bg-[#f26419] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#f26419]/25 transition hover:bg-[#ea580c] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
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
      </div>
    </div>
  );
}

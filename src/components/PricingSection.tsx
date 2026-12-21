"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/ModuleIcon";
import { buildWhatsappUrl } from "@/config/site";
import { PRICING_PLANS } from "@/data/modules";

interface PricingSectionProps {
  context?: "global" | "ve";
}

export function PricingSection({ context = "global" }: PricingSectionProps) {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const isYearly = cycle === "yearly";

  return (
    <section
      id="precios"
      className="scroll-mt-20 border-t border-stone-200/90 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#c2410c] dark:text-[#fb923c]">
              Precios claros · 7 días gratis sin tarjeta
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl dark:text-white">
              {context === "ve"
                ? "Un plan para cada etapa de tu negocio en Venezuela"
                : "Elige tu plan y empieza sin comisiones por venta"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-300">
              Prueba Foxmart durante 7 días gratis. Al pagar anual ahorras 2 meses
              completos en cualquiera de los tres planes.
            </p>
          </div>

          <div
            role="group"
            aria-label="Frecuencia de facturación"
            className="inline-flex self-start rounded-xl border border-stone-200 bg-[#f2eae0] p-1 dark:border-white/10 dark:bg-[#0d0d0e]"
          >
            <button
              type="button"
              onClick={() => setCycle("monthly")}
              className={`min-h-11 rounded-lg px-4 text-sm font-bold transition cursor-pointer ${
                !isYearly
                  ? "bg-white text-stone-900 shadow-xs dark:bg-[#1f1f23] dark:text-white"
                  : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setCycle("yearly")}
              className={`min-h-11 inline-flex items-center gap-1.5 rounded-lg px-4 text-sm font-bold transition cursor-pointer ${
                isYearly
                  ? "bg-[#f26419] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
              }`}
            >
              Anual
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  isYearly
                    ? "bg-white/20 text-white"
                    : "bg-[#f26419]/15 text-[#ea580c] dark:text-[#fb923c]"
                }`}
              >
                −2 meses
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = isYearly ? plan.yearlyUsd : plan.monthlyUsd;
            const periodLabel = isYearly ? "/año" : "/mes";
            const msg = `Hola, quiero activar la prueba de 7 días gratis del plan ${plan.name} (${cycle === "yearly" ? `$${plan.yearlyUsd}/año` : `$${plan.monthlyUsd}/mes`}) en Foxmart${context === "ve" ? " (Venezuela)" : ""}.`;
            const ctaUrl = buildWhatsappUrl(msg);

            return (
              <div
                key={plan.id}
                className={`group relative flex flex-col rounded-2xl border p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 ${
                  plan.highlighted
                    ? "border-[#f26419] bg-[#fffaf6] shadow-sm hover:border-[#ea580c] hover:bg-[#fff3e8] hover:shadow-md dark:border-[#f26419]/80 dark:bg-[#1a1512] dark:hover:border-[#fb923c] dark:hover:bg-[#291d16] dark:hover:shadow-[0_12px_30px_-10px_rgba(242,100,25,0.35)]"
                    : "border-stone-200 bg-[#f9f6f2] hover:border-[#f26419]/70 hover:bg-[#fffaf5] hover:shadow-md dark:border-white/10 dark:bg-[#0d0d0e] dark:hover:border-[#f26419]/80 dark:hover:bg-[#1f1713] dark:hover:shadow-[0_12px_30px_-10px_rgba(242,100,25,0.25)]"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-[#f26419] px-3 py-0.5 text-xs font-semibold text-white">
                    Recomendado
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-stone-900 transition-colors duration-200 group-hover:text-[#ea580c] dark:text-white dark:group-hover:text-[#fb923c]">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 min-h-[2.75rem] text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {plan.tagline}
                  </p>
                </div>

                <div className="mt-5 flex items-baseline gap-1.5 border-b border-stone-200/80 pb-5 dark:border-white/10">
                  <span className="font-mono-num text-4xl font-semibold tracking-tight text-stone-900 dark:text-white">
                    ${price}
                  </span>
                  <span className="text-sm font-medium text-stone-600 dark:text-stone-400">
                    USD {periodLabel}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 rounded-xl bg-white/80 p-3 text-xs font-semibold text-stone-800 dark:bg-white/5 dark:text-stone-200">
                  {plan.limits.map((limit) => (
                    <li key={limit}>{limit}</li>
                  ))}
                </ul>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-stone-800 dark:text-stone-200">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c] dark:text-[#fb923c]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* ponytail: alta automática contra control-plane diferida a siguiente paso */}
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                    plan.highlighted
                      ? "bg-[#f26419] text-white group-hover:bg-[#ea580c]"
                      : "bg-stone-900 text-white group-hover:bg-[#f26419] group-hover:text-white dark:bg-white dark:text-stone-900 dark:group-hover:bg-[#f26419] dark:group-hover:text-white"
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {plan.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

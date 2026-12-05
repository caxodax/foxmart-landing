import { Check, Globe, RefreshCw, Store } from "lucide-react";

const SYNC_EVENTS = [
  {
    icon: Store,
    channel: "Tienda online y móvil",
    detail: "Orden #2049 recibida sin comisiones",
    badge: "+$185.00",
    accent: "text-emerald-700 bg-emerald-500/12 dark:text-emerald-300 dark:bg-emerald-500/20",
  },
  {
    icon: RefreshCw,
    channel: "Inventario multi-sucursal",
    detail: "Existencias actualizadas en 3 sedes",
    badge: "En vivo",
    accent: "text-[#ea580c] bg-[#f26419]/12 dark:text-[#fb923c] dark:bg-[#f26419]/20",
  },
  {
    icon: Globe,
    channel: "Caja y multimoneda",
    detail: "Cobro registrado en moneda base y local",
    badge: "Cuadrado",
    accent: "text-stone-700 bg-stone-200/80 dark:text-stone-200 dark:bg-white/10",
  },
] as const;

export function HeroEcosystemVisual() {
  return (
    <div className="relative">
      {/* Marco principal blanco que contrasta limpio sobre el fondo Crema Arena */}
      <div className="overflow-hidden rounded-2xl border border-stone-300/80 bg-white shadow-[0_24px_60px_rgba(28,25,23,0.12)] dark:border-white/12 dark:bg-[#141416] dark:shadow-none">
        {/* Barra superior de estado operativo */}
        <div className="flex items-center justify-between gap-2 border-b border-stone-200 bg-[#141416] px-4 py-2.5 text-xs text-white dark:border-white/10 dark:bg-[#0d0d0e]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="truncate font-semibold">
              Panel conectado Foxmart
            </span>
          </div>
          <span className="font-mono-num shrink-0 rounded bg-white/10 px-2 py-0.5 text-[11px] text-stone-200">
            Físico + Online
          </span>
        </div>

        {/* Vista real del producto en producción */}
        <div className="border-b border-stone-200 bg-stone-100 p-2.5 dark:border-white/10 dark:bg-[#0d0d0e]">
          <div className="overflow-hidden rounded-xl border border-stone-200/80 bg-white dark:border-white/10">
            <img
              src="/screenshots/storefront-retail.webp"
              alt="Vista real de catálogo digital y control de stock en Foxmart"
              decoding="async"
              className="aspect-[16/9] w-full origin-top-left scale-[1.02] object-cover object-top"
            />
          </div>
        </div>

        {/* Tres eventos conectados en tiempo real (cero textos truncados) */}
        <div className="divide-y divide-stone-100 px-4 py-1 sm:px-5 dark:divide-white/10">
          {SYNC_EVENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.channel}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f2e9df] text-[#ea580c] dark:bg-white/10 dark:text-[#fb923c]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-stone-900 sm:text-sm dark:text-white">
                      {item.channel}
                    </p>
                    <p className="text-xs text-stone-600 dark:text-stone-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-mono-num shrink-0 rounded-md px-2 py-1 text-[11px] font-bold ${item.accent}`}
                >
                  {item.badge}
                </span>
              </div>
            );
          })}
        </div>

        {/* Pie de confianza operativa */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-[#f8f4ee] px-4 py-2.5 text-[11px] font-medium text-stone-600 sm:px-5 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-400">
          <span className="inline-flex items-center gap-1.5">
            <Check
              className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            Retail, gastronomía y distribución
          </span>
          <span>Adaptable a cualquier país y moneda</span>
        </div>
      </div>
    </div>
  );
}

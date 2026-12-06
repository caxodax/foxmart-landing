import { Check, ExternalLink, MessageCircle } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroEcosystemVisual } from "@/components/HeroEcosystemVisual";
import { InteractiveModuleShowcase } from "@/components/InteractiveModuleShowcase";
import { MobileNavMenu } from "@/components/MobileNavMenu";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ModuleQuoteBuilder } from "@/components/ModuleQuoteBuilder";
import { RealScreenshotsGallery } from "@/components/RealScreenshotsGallery";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_CONFIG, buildWhatsappUrl } from "@/config/site";
import {
  INDUSTRIES,
  ONBOARDING_STEPS,
  PAIN_POINTS,
} from "@/data/modules";

const DEMO_WHATSAPP_URL = buildWhatsappUrl(
  "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.",
);

const PROOF_COLUMNS = [
  {
    title: "Tienda online y app móvil",
    detail: "Tus clientes compran con tu marca desde su teléfono, sin descargas ni comisiones.",
  },
  {
    title: "Inventario multi-sucursal",
    detail: "Existencias, cajas y traslados sincronizados al instante entre tiendas y bodegas.",
  },
  {
    title: "Multimoneda automática",
    detail: "Opera en una sola moneda o en divisas combinadas con tasas siempre al día.",
  },
  {
    title: "Módulos según tu rubro",
    detail: "Activa cocina, repartidores, créditos o nómina solo cuando tu negocio lo pida.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f2eae0] text-[#1c1917] transition-colors dark:bg-[#0d0d0e] dark:text-[#f4f4f5]">
      {/* HEADER BLANCO (#FFFFFF) — Contraste inmediato con el Hero Crema Arena */}
      <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#141416]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/foxmart-logo.png"
              alt="Logo de Foxmart"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-stone-900 dark:text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="block text-[11px] text-stone-500 dark:text-stone-400">
                por {SITE_CONFIG.parentCompany}
              </span>
            </div>
          </a>

          <nav
            aria-label="Secciones principales"
            className="hidden items-center gap-6 text-sm font-medium text-stone-600 lg:flex dark:text-stone-300"
          >
            <a
              href="#problema"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Problema
            </a>
            <a
              href="#capturas"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Capturas
            </a>
            <a
              href="#modulos"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Módulos
            </a>
            <a
              href="#industrias"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Rubros
            </a>
            <a
              href="#cotizar"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Cotizar
            </a>
            <a
              href="#faq"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Preguntas
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#f26419] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#f26419]/25 transition hover:bg-[#ea580c] sm:text-sm"
            >
              Solicitar demo
            </a>
            <MobileNavMenu />
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO SPLIT 50/50 SOBRE CREMA ARENA (#F2EAE0) */}
        <section className="bg-[#f2eae0] py-12 sm:py-16 lg:py-20 dark:bg-[#0d0d0e]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Columna izquierda: Promesa global clara */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white px-3 py-1 text-xs font-semibold text-[#ea580c] shadow-xs dark:border-[#f26419]/30 dark:bg-[#141416] dark:text-[#fb923c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f26419]" />
                  Plataforma comercial modular
                </div>

                <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-stone-900 sm:text-5xl sm:leading-[1.08] dark:text-white">
                  Tu tienda física, tu tienda online y tu inventario en un solo sistema.
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-700 sm:text-lg dark:text-stone-300">
                  Cobra en caja, vende por internet sin comisiones y controla
                  múltiples sucursales desde una plataforma que se adapta a tu
                  rubro, tu moneda y tu país.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={DEMO_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f26419] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#f26419]/25 transition hover:bg-[#ea580c] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Solicitar demo en vivo
                  </a>
                  <a
                    href="#cotizar"
                    className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 shadow-xs transition hover:border-stone-400 hover:bg-stone-50 dark:border-white/20 dark:bg-[#141416] dark:text-white dark:hover:bg-white/10"
                  >
                    Armar mi cotización
                  </a>
                </div>

                <p className="mt-3 text-xs font-medium text-stone-600 dark:text-stone-400">
                  Demostración de 15 minutos con ejemplos reales de tu negocio.
                </p>
              </div>

              {/* Columna derecha: Escaparate conectado sin calculadora */}
              <div className="lg:col-span-6">
                <HeroEcosystemVisual />
              </div>
            </div>

            {/* Franja de 4 pilares universales */}
            <div className="mt-12 grid gap-6 border-t border-stone-300/80 pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 dark:border-white/10">
              {PROOF_COLUMNS.map((col) => (
                <div
                  key={col.title}
                  className="border-l-2 border-[#f26419] pl-4"
                >
                  <h2 className="text-sm font-bold text-stone-900 dark:text-white">
                    {col.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-400">
                    {col.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. BLANCO PURO (#FFFFFF) — Tablero comparativo: Parches vs. Foxmart */}
        <section
          id="problema"
          className="scroll-mt-20 border-t border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
                  Lo que cambia cuando dejas de operar con parches sueltos.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                Vender con hojas de cálculo, chats y cajas aisladas sirve para
                arrancar, pero frena cada nueva sede o canal que abres.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-stone-300/90 bg-white shadow-[0_18px_45px_rgba(28,25,23,0.06)] dark:border-white/12 dark:bg-[#0d0d0e] dark:shadow-none">
              {/* Encabezado de columnas (escritorio) */}
              <div className="hidden border-b border-stone-200 md:grid md:grid-cols-[180px_1fr_1fr] lg:grid-cols-[210px_1fr_1fr] dark:border-white/10">
                <div className="flex items-center bg-[#f5efe6] px-5 py-3.5 text-xs font-semibold text-stone-500 dark:bg-white/[0.03] dark:text-stone-400">
                  Área operativa
                </div>
                <div className="flex items-center justify-between gap-2 border-l border-stone-200/90 bg-[#f5efe6] px-6 py-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
                    Operación con parches sueltos
                  </span>
                  <span className="font-mono-num hidden shrink-0 whitespace-nowrap text-[11px] text-stone-500 lg:inline dark:text-stone-400">
                    Excel · Chats · Libretas
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 bg-[#141416] px-6 py-3.5 text-white dark:border-l dark:border-white/10 dark:bg-[#241a14]">
                  <span className="inline-flex items-center gap-2 text-xs font-bold">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#f26419]" />
                    Todo conectado en Foxmart
                  </span>
                  <span className="font-mono-num shrink-0 whitespace-nowrap text-[11px] text-stone-300">
                    1 solo sistema
                  </span>
                </div>
              </div>

              {/* Filas comparativas */}
              <div className="divide-y divide-stone-200 dark:divide-white/10">
                {PAIN_POINTS.map((pain) => (
                  <div
                    key={pain.step}
                    className="grid md:grid-cols-[180px_1fr_1fr] lg:grid-cols-[210px_1fr_1fr]"
                  >
                    {/* Índice + área */}
                    <div className="flex items-baseline gap-2.5 px-5 pt-5 pb-2 md:flex-col md:gap-1 md:py-6">
                      <span className="font-mono-num text-xs font-bold text-[#ea580c] dark:text-[#fb923c]">
                        {pain.step}
                      </span>
                      <h3 className="text-base font-extrabold text-stone-900 md:text-sm lg:text-base dark:text-white">
                        {pain.area}
                      </h3>
                    </div>

                    {/* Antes: parches sueltos */}
                    <div className="px-5 py-3 md:border-l md:border-stone-200/90 md:bg-[#faf7f2] md:px-6 md:py-6 dark:md:border-white/10 dark:md:bg-[#0d0d0e]">
                      <span className="mb-1 block text-[11px] font-semibold text-stone-500 md:hidden dark:text-stone-400">
                        Operando por partes:
                      </span>
                      <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                        {pain.fragmented}
                      </p>
                    </div>

                    {/* Después: Foxmart conectado */}
                    <div className="mx-4 mb-5 rounded-xl border border-stone-200/90 bg-[#f6efe6]/65 px-4 py-3.5 md:m-0 md:rounded-none md:border-0 md:border-l md:border-stone-200/90 md:bg-white md:px-6 md:py-6 dark:border-white/10 dark:bg-white/[0.05] dark:md:bg-[#181716]">
                      <span className="mb-1 block text-[11px] font-bold text-[#ea580c] md:hidden dark:text-[#fb923c]">
                        Con Foxmart:
                      </span>
                      <p className="flex items-start gap-2 text-sm font-bold text-stone-900 dark:text-white">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#f26419]"
                          aria-hidden="true"
                        />
                        <span>{pain.outcomeTitle}</span>
                      </p>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {pain.outcomeDetail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pie del tablero */}
              <div className="flex flex-col justify-between gap-2 border-t border-stone-200 bg-[#f5efe6]/75 px-5 py-3.5 text-xs text-stone-600 sm:flex-row sm:items-center sm:px-6 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-400">
                <span>
                  Reemplaza hojas de cálculo, libretas de cobro, catálogos en PDF
                  y cajas desconectadas.
                </span>
                <a
                  href="#capturas"
                  className="font-bold text-[#ea580c] hover:underline dark:text-[#fb923c]"
                >
                  Ver pantallas reales en operación ↓
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BLOQUE CARBÓN (#141416) — Capturas Reales en Producción */}
        <section
          id="capturas"
          className="scroll-mt-20 bg-[#141416] py-20 text-white sm:py-24 dark:border-y dark:border-white/10 dark:bg-[#0d0d0e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
                Así opera Foxmart hoy en negocios reales.
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-stone-300">
                Pantallas reales de comercios activos. Pulsa ampliar para
                revisar el menú digital, los modificadores de cocina y el
                rastreo de pedidos.
              </p>
            </div>

            <div className="mt-9">
              <RealScreenshotsGallery />
            </div>
          </div>
        </section>

        {/* 4. CREMA ARENA (#F2EAE0) — Módulos del Sistema */}
        <section
          id="modulos"
          className="scroll-mt-20 border-b border-stone-300/70 bg-[#f2eae0] py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
                Empiezas con la base y activas módulos cuando tu operación los pida.
              </h2>
              <p className="mt-2.5 text-base text-stone-700 dark:text-stone-300">
                Selecciona cada área para ver cómo resuelve el trabajo diario de
                tu equipo.
              </p>
            </div>

            <InteractiveModuleShowcase />
          </div>
        </section>

        {/* 5. BLANCO PURO (#FFFFFF) — Rubros y Puesta en Marcha */}
        <section
          id="industrias"
          className="scroll-mt-20 border-b border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#0d0d0e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
              Adaptado a cómo vende cada rubro
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind.title}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#f7f2ea] p-6 transition hover:border-[#f26419]/50 hover:shadow-md dark:border-white/10 dark:bg-[#141416] dark:hover:border-[#f26419]/50"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f26419] text-white shadow-sm shadow-[#f26419]/25">
                        <ModuleIcon name={ind.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-stone-900 dark:text-white">
                          {ind.title}
                        </h3>
                        <p className="text-xs font-medium text-[#ea580c] dark:text-[#fb923c]">
                          {ind.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {ind.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-stone-300/70 pt-4 dark:border-white/10">
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      Incluye: {ind.recommendedModules.join(", ")}
                    </p>
                    <a
                      href={buildWhatsappUrl(
                        `Hola, quiero cotizar Foxmart para mi negocio (${ind.title}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-block text-sm font-bold text-[#ea580c] underline-offset-4 hover:underline dark:text-[#fb923c]"
                    >
                      {ind.ctaLabel}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Puesta en marcha 01 - 02 - 03 */}
            <div className="mt-16 border-t border-stone-200 pt-14 dark:border-white/10">
              <h3 className="text-xl font-bold text-stone-900 dark:text-white">
                Puesta en marcha en días, no en meses
              </h3>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border-t-2 border-[#f26419] pt-4"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono-num text-sm font-extrabold text-[#ea580c] dark:text-[#fb923c]">
                        {item.step}
                      </span>
                      <span className="rounded bg-[#f7f2ea] px-2.5 py-0.5 text-xs font-semibold text-[#ea580c] dark:bg-[#f26419]/15 dark:text-[#fb923c]">
                        {item.timeframe}
                      </span>
                    </div>
                    <h4 className="mt-2 text-base font-bold text-stone-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. CREMA ARENA (#F2EAE0) — Cotizador Modular Interactivo */}
        <section
          id="cotizar"
          className="scroll-mt-20 border-b border-stone-300/70 bg-[#f2eae0] py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ModuleQuoteBuilder />
          </div>
        </section>

        {/* 7. BLANCO PURO (#FFFFFF) — Preguntas Frecuentes */}
        <section
          id="faq"
          className="scroll-mt-20 bg-white py-16 sm:py-20 dark:bg-[#0d0d0e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-3xl dark:text-white">
                  Preguntas frecuentes antes de empezar.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  ¿Tienes una duda específica sobre tu país, moneda o rubro?
                  Escríbenos directo y te respondemos con ejemplos reales.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER CREMA ARENA (#F2EAE0) */}
      <footer className="border-t border-stone-300/80 bg-[#f2eae0] py-10 text-xs text-stone-700 dark:border-white/10 dark:bg-[#141416] dark:text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/foxmart-logo.png"
              alt="Logo de Foxmart"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div>
              <p className="font-semibold text-stone-900 dark:text-white">
                {SITE_CONFIG.brandName} — Sistema comercial modular
              </p>
              <p className="mt-0.5">
                © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Desarrollado
                por{" "}
                <a
                  href={SITE_CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#ea580c] hover:underline dark:text-[#fb923c]"
                >
                  {SITE_CONFIG.parentCompany}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Inicio
            </a>
            <a
              href="#problema"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Problema
            </a>
            <a
              href="#capturas"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Capturas
            </a>
            <a
              href="#modulos"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Módulos
            </a>
            <a
              href="#cotizar"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Cotizar
            </a>
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-stone-900 hover:underline dark:text-white"
            >
              WhatsApp demo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

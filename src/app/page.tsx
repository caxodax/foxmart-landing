import { Check, ExternalLink, MessageCircle } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InteractiveModuleShowcase } from "@/components/InteractiveModuleShowcase";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";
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
    title: "Tu propia app en el celular",
    detail: "Tus clientes compran con tu marca desde su navegador, sin descargas.",
  },
  {
    title: "Tasa BCV siempre al día",
    detail: "Precios y cierres en bolívares y divisas actualizados sin cálculos manuales.",
  },
  {
    title: "Cero comisión por venta",
    detail: "Cada pago de tu tienda online entra directo a las cuentas de tu negocio.",
  },
  {
    title: "Varias sedes conectadas",
    detail: "Inventario, arqueos de caja y traslados sincronizados al instante.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1c1917] transition-colors dark:bg-[#0d0d0e] dark:text-[#f4f4f5]">
      {/* Header limpio y nativo a MarketOS */}
      <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#141416]/90">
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
            className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex dark:text-stone-300"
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
        {/* 1. HERO — Alineado a la izquierda + Terminal táctil */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-[#ea580c] dark:border-[#f26419]/30 dark:bg-[#f26419]/15 dark:text-[#fb923c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f26419]" />
                Sistema comercial en producción
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-stone-900 sm:text-6xl sm:leading-[1.05] dark:text-white">
                Vende en mostrador y desde el celular sin cuadrar cuentas a mano.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
                Foxmart une tu caja, tienda online, pantalla de cocina, delivery
                y cuentas por cobrar en un solo sistema con tasa BCV automática
                y Pago Móvil integrado.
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
                  className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 shadow-sm transition hover:border-stone-400 hover:bg-stone-50 dark:border-white/20 dark:bg-[#141416] dark:text-white dark:hover:bg-white/10"
                >
                  Armar cotización por módulos
                </a>
                <span className="text-xs font-medium text-stone-500 sm:ml-2 dark:text-stone-400">
                  Demo de 15 min con ejemplos de tu rubro.
                </span>
              </div>
            </div>

            <InteractivePosDemo />

            {/* Franja de 4 pilares con acento superior naranja */}
            <div className="mt-14 grid gap-6 border-t border-stone-200 pt-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/10">
              {PROOF_COLUMNS.map((col) => (
                <div
                  key={col.title}
                  className="border-l-2 border-[#f26419] pl-4"
                >
                  <h2 className="text-sm font-bold text-stone-900 dark:text-white">
                    {col.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    {col.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. PROBLEMA -> SOLUCIÓN (Contraste claro entre fricción y alivio operativo) */}
        <section
          id="problema"
          className="scroll-mt-20 border-t border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
                Lo que hoy frena tu caja cuando operas con Excel y chats sueltos.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                Cada hora invertida recalculando precios, contando estantes o
                cruzando capturas de pago es margen que pierde tu negocio.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {PAIN_POINTS.map((pain) => (
                <div
                  key={pain.quote}
                  className="grid gap-4 rounded-2xl border border-stone-200 bg-[#faf8f5] p-5 transition hover:border-stone-300 sm:grid-cols-12 sm:items-center sm:p-6 dark:border-white/10 dark:bg-[#0d0d0e] dark:hover:border-white/20"
                >
                  <div className="sm:col-span-7">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-[#ea580c] dark:bg-[#f26419]/20 dark:text-[#fb923c]">
                        <ModuleIcon name={pain.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="text-base font-bold text-stone-900 dark:text-white">
                        {pain.quote}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {pain.detail}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-600/20 bg-white p-4 shadow-sm sm:col-span-5 dark:border-emerald-500/25 dark:bg-[#141416]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Con Foxmart</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold leading-relaxed text-stone-900 dark:text-stone-100">
                      {pain.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. BLOQUE ANCLA CARBÓN (#141416) — Capturas Reales que saltan a la vista */}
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

        {/* 4. MÓDULOS + RUBROS + PUESTA EN MARCHA */}
        <section
          id="modulos"
          className="scroll-mt-20 border-b border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
                Empiezas con la base y activas módulos cuando tu operación los pida.
              </h2>
              <p className="mt-2.5 text-base text-stone-600 dark:text-stone-300">
                Selecciona cada área para ver cómo resuelve el trabajo diario de
                tu equipo.
              </p>
            </div>

            <InteractiveModuleShowcase />

            {/* Rubros con relieve táctil */}
            <div
              id="industrias"
              className="scroll-mt-20 mt-20 border-t border-stone-200 pt-16 dark:border-white/10"
            >
              <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-stone-900 sm:text-3xl dark:text-white">
                Adaptado a cómo vende cada rubro
              </h3>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind.title}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#faf8f5] p-6 transition hover:border-[#f26419]/50 hover:shadow-md dark:border-white/10 dark:bg-[#0d0d0e] dark:hover:border-[#f26419]/50"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f26419] text-white shadow-sm shadow-[#f26419]/25">
                          <ModuleIcon name={ind.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <h4 className="text-base font-bold text-stone-900 dark:text-white">
                            {ind.title}
                          </h4>
                          <p className="text-xs font-medium text-[#ea580c] dark:text-[#fb923c]">
                            {ind.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                        {ind.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-stone-200/80 pt-4 dark:border-white/10">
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
                      <span className="rounded bg-orange-50 px-2 py-0.5 text-xs font-semibold text-[#ea580c] dark:bg-[#f26419]/15 dark:text-[#fb923c]">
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

        {/* 5. COTIZADOR MODULAR (2 columnas con orden lateral en carbón) */}
        <section id="cotizar" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ModuleQuoteBuilder />
          </div>
        </section>

        {/* 6. PREGUNTAS FRECUENTES */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-stone-200 bg-white py-16 sm:py-20 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-stone-900 sm:text-3xl dark:text-white">
              Preguntas frecuentes antes de empezar
            </h2>
            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-[#faf8f5] py-10 text-xs text-stone-600 dark:border-white/10 dark:bg-[#0d0d0e] dark:text-stone-400">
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

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroEcosystemVisual } from "@/components/HeroEcosystemVisual";
import { MobileNavMenu } from "@/components/MobileNavMenu";
import { WhatsAppIcon } from "@/components/ModuleIcon";
import { ModuleQuoteBuilder } from "@/components/ModuleQuoteBuilder";
import { OperationsLiveCompare } from "@/components/OperationsLiveCompare";
import { PricingSection } from "@/components/PricingSection";
import { RealScreenshotsGallery } from "@/components/RealScreenshotsGallery";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_CONFIG, buildWhatsappUrl } from "@/config/site";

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
              src="/foxmart/foxmart-logo.png"
              alt="Logo de Foxmart"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-stone-900 dark:text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                por {SITE_CONFIG.parentCompany}
              </span>
            </div>
          </a>

          <nav
            aria-label="Secciones principales"
            className="hidden items-center gap-6 text-sm font-medium text-stone-800 lg:flex dark:text-stone-200"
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
              Tu tienda
            </a>
            <a
              href="#industrias"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Control móvil
            </a>
            <a
              href="#cotizar"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Cotizar
            </a>
            <a
              href="#precios"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Precios
            </a>
            <Link
              href="/ve"
              className="transition hover:text-stone-950 dark:hover:text-white"
            >
              Venezuela
            </Link>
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
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#f26419] px-3 py-2 text-xs font-bold text-white shadow-sm shadow-[#f26419]/25 transition hover:bg-[#ea580c] sm:px-4 sm:text-sm"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              Solicitar demo
            </a>
            <MobileNavMenu />
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO SPLIT 50/50 SOBRE CREMA ARENA (#F2EAE0) */}
        <section className="bg-[#f2eae0] py-12 sm:py-14 lg:py-16 dark:bg-[#0d0d0e]">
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

                <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-800 sm:text-lg dark:text-stone-200">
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
                    <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                    Solicitar demo en vivo
                  </a>
                  <a
                    href="#cotizar"
                    className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 shadow-xs transition hover:border-stone-400 hover:bg-stone-50 dark:border-white/20 dark:bg-[#141416] dark:text-white dark:hover:bg-white/10"
                  >
                    Armar mi cotización
                  </a>
                </div>

                <p className="mt-3.5 text-sm font-semibold text-stone-800 sm:text-[15px] dark:text-stone-200">
                  Demostración de 15 minutos con ejemplos reales de tu negocio.
                </p>
              </div>

              {/* Columna derecha: Escaparate conectado sin calculadora */}
              <div className="lg:col-span-6">
                <HeroEcosystemVisual />
              </div>
            </div>

            {/* Franja de 4 pilares universales */}
            <div className="mt-8 grid gap-6 border-t border-stone-300/80 pt-5 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4 dark:border-white/10">
              {PROOF_COLUMNS.map((col) => (
                <div
                  key={col.title}
                  className="pillar-hover group border-l-2 border-[#f26419] py-2.5 pr-3 pl-4 transition-colors duration-300 hover:bg-stone-900/[0.025]"
                >
                  <h2 className="relative z-10 text-[15px] font-bold text-stone-900 transition-colors duration-300 group-hover:text-[#ea580c] dark:text-white dark:group-hover:text-[#fdba74]">
                    {col.title}
                  </h2>
                  <p className="relative z-10 mt-1 text-sm leading-relaxed text-stone-800 transition-colors duration-300 dark:text-white">
                    {col.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. BLANCO PURO (#FFFFFF) — Comparador visual en vivo: Excel/WhatsApp vs. Foxmart */}
        <section
          id="problema"
          className="scroll-mt-20 border-t border-stone-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
              <h2 className="max-w-xl text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
                Lo que cambia cuando dejas atrás Excel, WhatsApp y sistemas aislados.
              </h2>
              <p className="max-w-sm text-[15px] font-medium leading-relaxed text-stone-800 dark:text-stone-200">
                Compara tu operación diaria entre herramientas sueltas y una
                sola plataforma hecha para vender.
              </p>
            </div>

            <OperationsLiveCompare />
          </div>
        </section>

        {/* 3. CREMA ARENA (#F2EAE0) — Lo que ve tu cliente al comprarte */}
        <section
          id="capturas"
          className="scroll-mt-20 border-t border-stone-200/90 bg-[#f2eae0] py-16 sm:py-24 dark:border-white/10 dark:bg-[#0d0d0e]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white px-3 py-1 text-xs font-semibold text-[#ea580c] shadow-2xs dark:border-[#f26419]/30 dark:bg-[#141416] dark:text-[#fb923c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f26419]" />
                  Lo que ve tu cliente
                </div>
                <h2 className="mt-3.5 text-3xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-4xl dark:text-white">
                  Tu propia tienda online: así te compran sin comisiones.
                </h2>
              </div>
              <p className="max-w-md text-[15px] font-medium leading-relaxed text-stone-800 dark:text-stone-200">
                Capturas reales en producción. Tus compradores eligen,
                personalizan y consultan su pedido solos desde cualquier
                pantalla.
              </p>
            </div>

            <div className="mt-9">
              <RealScreenshotsGallery />
            </div>
          </div>
        </section>

        {/* 4 y 5. BLANCO (#FFFFFF) + CREMA ARENA (#F2EAE0) — Rubros interactivos conectados al Cotizador */}
        <ModuleQuoteBuilder />

        {/* 5.5. BLANCO (#FFFFFF) — Planes y Precios Públicos (7 días gratis) */}
        <PricingSection context="global" />

        {/* 6. BLANCO PURO (#FFFFFF) — Preguntas Frecuentes */}
        <section
          id="faq"
          className="scroll-mt-20 bg-white py-16 sm:py-20 dark:bg-[#141416]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-3xl dark:text-white">
                  Preguntas frecuentes antes de empezar.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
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
      <footer className="border-t border-stone-300/80 bg-[#f2eae0] py-10 text-sm text-stone-800 dark:border-white/10 dark:bg-[#0d0d0e] dark:text-stone-200">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/foxmart/foxmart-logo.png"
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
              Tu tienda
            </a>
            <a
              href="#industrias"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Control móvil
            </a>
            <a
              href="#cotizar"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Cotizar
            </a>
            <a
              href="#precios"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Precios
            </a>
            <Link
              href="/ve"
              className="hover:text-stone-950 dark:hover:text-white"
            >
              Venezuela
            </Link>
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#15803D] hover:underline dark:text-[#25D366]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              WhatsApp demo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

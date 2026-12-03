import {
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InteractiveModuleShowcase } from "@/components/InteractiveModuleShowcase";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";
import { MobileNavMenu } from "@/components/MobileNavMenu";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ModuleQuoteBuilder } from "@/components/ModuleQuoteBuilder";
import { RealScreenshotsGallery } from "@/components/RealScreenshotsGallery";
import { ScrollTopFab } from "@/components/ScrollTopFab";
import { SITE_CONFIG, buildWhatsappUrl } from "@/config/site";
import {
  INDUSTRIES,
  ONBOARDING_STEPS,
  PAIN_POINTS,
} from "@/data/modules";

const DEMO_WHATSAPP_URL = buildWhatsappUrl(
  "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.",
);

const PROOF_METRICS = [
  {
    value: "Tu App propia",
    label: "Tus clientes compran desde su celular con tu marca, sin descargas",
  },
  {
    value: "Tasa BCV al día",
    label: "Precios en bolívares y divisas actualizados automáticamente",
  },
  {
    value: "0% Comisión",
    label: "Tus ventas online entran directo a tu negocio, sin intermediarios",
  },
  {
    value: "Multi-sucursal",
    label: "Inventario, cajas y traslados conectados en tiempo real",
  },
];

const CAPABILITY_MARQUEE = [
  "Tasa BCV automática",
  "Pago Móvil integrado",
  "Tu propia App en el celular",
  "Punto de Venta y Caja",
  "Pantalla de Cocina en vivo",
  "Delivery y Repartidores",
  "Múltiples sucursales",
  "Créditos y Cuentas por Cobrar",
  "Nómina y Personal",
  "0% comisión por venta",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0b0b0f] text-slate-100">
      {/* Floating Frosted Pill Navbar */}
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#12121a]/85 px-3 py-2 shadow-2xl backdrop-blur-xl sm:px-4">
          <a href="#" className="flex items-center gap-2.5 pl-0.5">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-md shadow-[#ea580c]/20">
              <img
                src="/foxmart-logo.jpg"
                alt="Logo de Foxmart"
                className="h-full w-full object-contain"
              />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="block text-[10px] font-medium text-slate-400">
                by {SITE_CONFIG.parentCompany}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 text-xs font-medium text-slate-300 md:flex">
            <a
              href="#problema"
              className="rounded-full px-3.5 py-1.5 transition hover:text-white"
            >
              Problema
            </a>
            <a
              href="#capturas"
              className="rounded-full px-3.5 py-1.5 transition hover:text-white"
            >
              Capturas
            </a>
            <a
              href="#modulos"
              className="rounded-full px-3.5 py-1.5 transition hover:text-white"
            >
              Cómo funciona
            </a>
            <a
              href="#cotizar"
              className="rounded-full px-3.5 py-1.5 transition hover:text-white"
            >
              Cotizar
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-950 shadow-md transition hover:bg-orange-50"
            >
              Solicitar Demo
              <ArrowRight className="h-3.5 w-3.5 text-[#ea580c]" aria-hidden="true" />
            </a>
            <MobileNavMenu />
          </div>
        </div>
      </header>

      <main>
        {/* 1. OSCURO — Hero + Social Proof integrados */}
        <section className="relative overflow-hidden bg-[#0b0b0f] pb-20 pt-14 sm:pb-24 sm:pt-20">
          <div
            className="animate-aurora pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[58rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#ea580c]/30 via-[#f26419]/20 to-[#fbbf24]/20 blur-[130px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#fb923c]">
              Sistema Comercial Modular · En producción
            </p>

            <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.06]">
              Vende en tienda y online{" "}
              <span className="text-gradient-foxmart">sin Excel ni caos.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Foxmart unifica tu Caja (Punto de Venta), Tienda Online lista para
              el celular, Cocina en vivo, Delivery y Cuentas por Cobrar — con{" "}
              <strong className="font-semibold text-white">
                tasa BCV automática y Pago Móvil integrado
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={DEMO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl transition hover:bg-orange-50 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />
                Solicitar Demo
              </a>
              <a
                href="#cotizar"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15 sm:w-auto"
              >
                Armar cotización
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Demo en vivo de 15 min · Sin compromiso
            </p>

            <InteractivePosDemo />

            {/* Social Proof integrado al cierre del Hero */}
            <div className="mt-14 border-t border-white/10 pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Diseñado para la operación real de comercios y restaurantes
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PROOF_METRICS.map((item) => (
                  <div
                    key={item.value}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left"
                  >
                    <p className="text-gradient-foxmart text-lg font-extrabold sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. CLARO — El Problema Actualmente (Editorial 2 columnas + puente a solución) */}
        <section
          id="problema"
          className="bg-warm-grid scroll-mt-24 py-16 text-[#09090b] sm:py-20"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:sticky lg:top-24 lg:col-span-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                El problema actualmente
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-[#09090b] sm:text-4xl">
                Si operas con Excel y chats sueltos,{" "}
                <span className="text-gradient-foxmart">
                  esto te está frenando hoy.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                Cada hora perdida cuadrando tasas, inventarios o cierres manuales
                es margen y tiempo que se le escapa a tu negocio.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {PAIN_POINTS.map((pain) => (
                <div
                  key={pain.quote}
                  className="flex flex-col justify-between rounded-3xl border border-orange-200/70 bg-white p-6 shadow-sm transition hover:border-orange-300"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-50 text-[#ea580c]">
                        <ModuleIcon name={pain.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-bold tracking-wider text-[#ea580c]">
                        {pain.category}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-base font-bold text-[#09090b] sm:text-lg">
                      {pain.quote}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {pain.detail}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#ea580c]">
                    Con Foxmart →{" "}
                    <span className="font-medium text-[#09090b]">
                      {pain.solution}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. OSCURO — Capturas Reales en Carrusel */}
        <section
          id="capturas"
          className="bg-dots-obsidian scroll-mt-24 border-y border-white/10 py-20 text-white sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                  Producto real en vivo
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
                  Mira Foxmart operando hoy.
                </h2>
              </div>
              <div className="md:col-span-6">
                <p className="text-base leading-relaxed text-slate-300">
                  Recorre las pantallas reales o toca <strong className="text-white">Ampliar</strong> para
                  inspeccionar la vitrina online, el personalizador de platos y el
                  rastreo de pedidos.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <RealScreenshotsGallery />
            </div>
          </div>
        </section>

        {/* 4. CLARO — Cómo Funciona (Módulos por pestañas) */}
        <section
          id="modulos"
          className="scroll-mt-24 bg-[#fff9f5] py-20 text-[#09090b] sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                Cómo funciona nuestro software
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-[#09090b] sm:text-4xl">
                Empieza con el núcleo y activa módulos cuando crezcas.
              </h2>
              <p className="mt-3 text-base text-[#334155]">
                Explora un módulo a la vez para ver cómo resuelve tu día a día.
              </p>
            </div>

            <InteractiveModuleShowcase />
          </div>
        </section>

        {/* 5. OSCURO — Industrias + Flujo de arranque */}
        <section
          id="industrias"
          className="scroll-mt-24 border-t border-white/10 bg-[#0b0b0f] py-20 text-white sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                Hecho para tu rubro
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Un solo sistema que se adapta a tu negocio
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind.title}
                  className="flex flex-col items-center rounded-3xl border border-white/10 bg-[#11111a]/90 p-7 text-center transition hover:-translate-y-1 hover:border-[#f26419]/45"
                >
                  <div className="bg-gradient-foxmart flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md shadow-[#ea580c]/25">
                    <ModuleIcon name={ind.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-white">
                    {ind.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#fb923c]">
                    {ind.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                    {ind.description}
                  </p>
                  <div className="mt-5 w-full border-t border-white/10 pt-4">
                    <p className="text-[11px] font-medium text-slate-400">
                      {ind.recommendedModules.join(" · ")}
                    </p>
                    <a
                      href={buildWhatsappUrl(
                        `Hola, quiero cotizar Foxmart para mi negocio (${ind.title}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#fb923c] transition hover:text-white"
                    >
                      {ind.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Flujo de arranque con tiempos y conexión visible */}
            <div className="mt-16">
              <p className="text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                Cómo arrancamos contigo
              </p>
              <div className="relative mt-6 grid gap-5 md:grid-cols-3">
                <div
                  className="pointer-events-none absolute left-8 right-8 top-10 hidden h-0.5 bg-gradient-to-r from-[#ea580c]/60 via-[#f26419]/60 to-[#fbbf24]/60 md:block"
                  aria-hidden="true"
                />
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="relative rounded-3xl border border-white/10 bg-[#11111a] p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="bg-gradient-foxmart inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold text-white shadow">
                        {item.step}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                        {item.timeframe}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. CLARO — FAQ (2 columnas) */}
        <section
          id="faq"
          className="bg-warm-grid scroll-mt-24 py-16 text-[#09090b] sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ea580c]">
                Preguntas frecuentes
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-[#09090b] sm:text-4xl">
                ¿Tienes dudas? Resolvemos rápido.
              </h2>
            </div>
            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* Capability Marquee */}
        <div className="overflow-hidden border-t border-white/10 bg-[#0b0b0f] py-4">
          <div className="animate-marquee gap-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
            {[...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-3 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#f26419]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 7. OSCURO — Cotizador Modular (Cierre fuerte) */}
        <section id="cotizar" className="bg-dots-obsidian scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <ModuleQuoteBuilder />
          </div>
        </section>
      </main>

      {/* COMPACT AURORA FOOTER */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0f] py-12 text-sm text-slate-400">
        <div
          className="animate-aurora pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[52rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#ea580c]/30 via-[#f26419]/20 to-[#fbbf24]/25 blur-[110px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-md shadow-[#ea580c]/20">
              <img
                src="/foxmart-logo.jpg"
                alt="Logo de Foxmart"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="font-semibold text-white">
                {SITE_CONFIG.brandName} · Sistema Comercial Modular
              </p>
              <p className="mt-0.5 text-slate-500">
                © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Un
                producto desarrollado por{" "}
                <a
                  href={SITE_CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#fb923c] hover:underline"
                >
                  {SITE_CONFIG.parentCompany}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
            <a href="#problema" className="hover:text-white">
              Problema
            </a>
            <a href="#capturas" className="hover:text-white">
              Capturas
            </a>
            <a href="#modulos" className="hover:text-white">
              Módulos
            </a>
            <a href="#cotizar" className="hover:text-white">
              Cotizar
            </a>
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:underline"
            >
              WhatsApp Demo
            </a>
          </div>
        </div>
      </footer>

      <ScrollTopFab />
    </div>
  );
}

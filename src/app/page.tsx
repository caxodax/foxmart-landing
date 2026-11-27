import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InteractiveModuleShowcase } from "@/components/InteractiveModuleShowcase";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ModuleQuoteBuilder } from "@/components/ModuleQuoteBuilder";
import { RealScreenshotsGallery } from "@/components/RealScreenshotsGallery";
import { ScrollTopFab } from "@/components/ScrollTopFab";
import { SITE_CONFIG, buildWhatsappUrl } from "@/config/site";
import {
  INDUSTRIES,
  LOCAL_ADVANTAGES,
  ONBOARDING_STEPS,
  PAIN_POINTS,
} from "@/data/modules";

const DEMO_WHATSAPP_URL = buildWhatsappUrl(
  "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.",
);

const PROOF_METRICS = [
  { value: "4+ Rubros", label: "Retail, comida, bodegones y distribuidoras" },
  { value: "BCV Auto", label: "Sincronización automática de tasa" },
  { value: "0% Comisión", label: "Tu tienda online PWA sin peajes" },
  { value: "Multi-sede", label: "Stock, caja y transferencias en vivo" },
];

const CAPABILITY_MARQUEE = [
  "Tasa BCV automática",
  "Pago Móvil integrado",
  "Tienda Online PWA",
  "POS y Turnos de Caja",
  "Cocina KDS en vivo",
  "Delivery y Flota",
  "Multi-sucursal",
  "Cuentas por Cobrar (CxC)",
  "Nómina y RRHH",
  "0% comisión por venta",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0b0b0f] text-slate-100">
      {/* Floating Frosted Pill Navbar (Posición Serial: Inicio y CTA en los extremos) */}
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#12121a]/80 px-3 py-2 shadow-2xl backdrop-blur-xl sm:px-4">
          <a href="#" className="flex items-center gap-2.5 pl-1">
            <span className="bg-gradient-foxbyte flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-md shadow-[#7732f5]/30">
              F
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

          <a
            href={DEMO_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-950 shadow-md transition hover:bg-slate-100"
          >
            Solicitar Demo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* 1. HERO — Promesa clara + Pico interactivo */}
        <section className="relative overflow-hidden bg-[#0b0b0f] pb-20 pt-14 sm:pb-24 sm:pt-20">
          <div
            className="animate-aurora pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[58rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#7732f5]/30 via-[#a855f7]/20 to-[#ff8a5b]/25 blur-[130px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a286ff]">
              Sistema Comercial Modular · En producción
            </p>

            <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.06]">
              Vende en tienda y online{" "}
              <span className="text-gradient-foxbyte">sin Excel ni caos.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Foxmart unifica Punto de Venta (POS), Tienda Online PWA, Cocina
              (KDS), Delivery y Cuentas por Cobrar — con{" "}
              <strong className="font-semibold text-white">
                tasa BCV automática y Pago Móvil integrado
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#simulador"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl transition hover:bg-slate-100 sm:w-auto"
              >
                Probar simulador
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={DEMO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Solicitar Demo
              </a>
            </div>

            <InteractivePosDemo />
          </div>
        </section>

        {/* 2. SOCIAL PROOF — Respaldo operativo en producción */}
        <section className="relative border-y border-white/10 bg-[#0e0e15] py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Plataforma probada en operaciones reales de comercio y gastronomía
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PROOF_METRICS.map((item) => (
                <div
                  key={item.value}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center"
                >
                  <p className="text-gradient-foxbyte text-xl font-extrabold sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. EL PROBLEMA ACTUALMENTE — Empatía antes de la solución */}
        <section
          id="problema"
          className="bg-dots-obsidian relative overflow-hidden pb-28 pt-20 sm:pb-32 sm:pt-24"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-12 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-[#7732f5]/15 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#a286ff]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                El problema actualmente
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Si operas con Excel y chats sueltos,{" "}
                <span className="text-gradient-foxbyte">
                  esto te está frenando hoy.
                </span>
              </h2>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {PAIN_POINTS.map((pain) => (
                <div
                  key={pain.quote}
                  className="rounded-3xl border border-white/10 bg-[#11111a]/90 p-7 transition hover:border-[#906fff]/45"
                >
                  <h3 className="text-lg font-bold text-white">{pain.quote}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {pain.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Seamless melt into #f5f2ff */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#f5f2ff]"
            aria-hidden="true"
          />
        </section>

        {/* 4. CAPTURAS REALES + BENEFICIOS (Divulgación Progresiva + Pareto) */}
        <section
          id="capturas"
          className="bg-lilac-grid py-20 text-[#282832] sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7732f5]">
                  Producto real en vivo
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-[#282832] sm:text-5xl">
                  Mira Foxmart operando hoy.
                </h2>
              </div>
              <div className="md:col-span-6">
                <p className="text-base leading-relaxed text-[#444656]">
                  Toca <strong>Ampliar</strong> en cualquier pantalla para
                  inspeccionar la vitrina PWA, el personalizador de platos para
                  cocina y el rastreo de pedidos.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <RealScreenshotsGallery />
            </div>

            {/* Beneficios clave en tarjeta dividida */}
            <div className="mt-16 overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_64px_rgba(40,40,50,0.08)] ring-1 ring-[#7732f5]/10 lg:grid lg:grid-cols-12">
              <div className="bg-gradient-foxbyte relative flex items-center justify-center overflow-hidden p-8 sm:p-10 lg:col-span-6">
                <div className="grid w-full max-w-md grid-cols-3 gap-3">
                  {[
                    { metric: "BCV", label: "Sync Auto" },
                    { metric: "0%", label: "Comisión" },
                    { metric: "PWA", label: "App Propia" },
                  ].map((card, idx) => (
                    <div
                      key={card.metric}
                      className={`rounded-2xl border border-white/20 bg-[#0b0b0f]/85 p-4 text-center text-white shadow-xl backdrop-blur ${
                        idx === 1 ? "-translate-y-2" : "translate-y-1"
                      }`}
                    >
                      <p className="text-2xl font-extrabold">{card.metric}</p>
                      <p className="mt-1 text-[11px] font-medium text-slate-300">
                        {card.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7732f5]">
                  Beneficios reales
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#282832] sm:text-3xl">
                  Diseñado para operar en la realidad local
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {LOCAL_ADVANTAGES.map((adv) => (
                    <li
                      key={adv.title}
                      className="flex items-start gap-2.5 text-sm text-[#444656]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7732f5]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[#282832]">{adv.title}:</strong>{" "}
                        {adv.description}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <a
                    href="#cotizar"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0b0b0f] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#7732f5]"
                  >
                    Armar mi cotización
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CÓMO FUNCIONA — Módulos por pestañas + Industrias + Flujo conectado */}
        <section
          id="modulos"
          className="border-t border-[#7732f5]/10 bg-[#f5f2ff] py-20 text-[#282832] sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7732f5]">
                Cómo funciona nuestro software
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-[#282832] sm:text-4xl">
                Empieza con el núcleo y activa módulos cuando crezcas.
              </h2>
              <p className="mt-3 text-base text-[#616379]">
                Explora un módulo a la vez para ver cómo resuelve tu día a día.
              </p>
            </div>

            <InteractiveModuleShowcase />
          </div>
        </section>

        <section
          id="industrias"
          className="relative bg-[#ece8ff]/60 pb-28 pt-20 text-[#282832] sm:pb-32 sm:pt-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7732f5]">
                  Hecho para tu rubro
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-[#282832] sm:text-4xl">
                  Un solo sistema que se adapta a tu negocio
                </h2>
              </div>
              <a
                href={DEMO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#282832] shadow-[0_12px_32px_rgba(119,50,245,0.14)] transition hover:text-[#7732f5]"
              >
                Solicitar Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind.title}
                  className="flex flex-col rounded-3xl border border-[#7732f5]/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7732f5]/10"
                >
                  <div className="bg-gradient-foxbyte flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md shadow-[#7732f5]/20">
                    <ModuleIcon name={ind.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#282832]">
                    {ind.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#7732f5]">
                    {ind.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#616379]">
                    {ind.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 text-[11px] font-medium text-[#616379]">
                    {ind.recommendedModules.join(" · ")}
                  </div>
                </div>
              ))}
            </div>

            {/* Flujo de arranque con Conexión Uniforme */}
            <div className="mt-16">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7732f5]">
                Cómo arrancamos contigo
              </p>
              <div className="relative mt-6 grid gap-5 md:grid-cols-3">
                {/* Línea conectora visible en desktop */}
                <div
                  className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden h-0.5 bg-gradient-to-r from-[#7732f5]/40 via-[#a855f7]/40 to-[#ff8a5b]/40 md:block"
                  aria-hidden="true"
                />
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="relative rounded-3xl border border-[#7732f5]/15 bg-white/90 p-6 shadow-sm backdrop-blur"
                  >
                    <span className="bg-gradient-foxbyte inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold text-white shadow">
                      {item.step}
                    </span>
                    <h4 className="mt-3 text-base font-bold text-[#282832]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#616379]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0b0b0f]"
            aria-hidden="true"
          />
        </section>

        {/* Capability Marquee */}
        <div className="overflow-hidden border-y border-white/10 bg-[#0b0b0f] py-4">
          <div className="animate-marquee gap-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
            {[...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-3 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#906fff]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 6. COTIZADOR MODULAR (Regla del Pico y el Final) */}
        <section id="cotizar" className="bg-dots-obsidian py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <ModuleQuoteBuilder />
          </div>
        </section>

        {/* 7. FAQ */}
        <section
          id="faq"
          className="bg-[#f5f2ff] py-20 text-[#282832] sm:py-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7732f5]">
                Preguntas frecuentes
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-[#282832] sm:text-4xl">
                ¿Tienes dudas? Resolvemos rápido.
              </h2>
            </div>
            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      {/* CLOSING CTA & AURORA FOOTER (Posición Serial Final) */}
      <footer className="relative overflow-hidden bg-[#0b0b0f] pb-12 pt-20 text-sm text-slate-400">
        <div
          className="animate-aurora pointer-events-none absolute -bottom-24 left-1/2 h-80 w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7732f5]/35 via-[#c048ff]/25 to-[#ff8a5b]/35 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="bg-gradient-foxbyte mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-extrabold text-white shadow-lg shadow-[#7732f5]/30">
            F
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Te ayudamos a ordenar tu operación y escalar tus ventas.
          </h2>
          <div className="mt-7 flex justify-center">
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl transition hover:bg-slate-100"
            >
              Agendar Demo por WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-16 flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/10 px-4 pt-8 text-xs sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-semibold text-white">
              {SITE_CONFIG.brandName} · Sistema Comercial Modular
            </p>
            <p className="mt-1 text-slate-500">
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Un producto
              desarrollado por{" "}
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#a286ff] hover:underline"
              >
                {SITE_CONFIG.parentCompany}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              .
            </p>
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
              Solicitar Demo
            </a>
          </div>
        </div>
      </footer>

      <ScrollTopFab />
    </div>
  );
}

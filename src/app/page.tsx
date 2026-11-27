import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InteractiveModuleShowcase } from "@/components/InteractiveModuleShowcase";
import { InteractivePosDemo } from "@/components/InteractivePosDemo";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ModuleQuoteBuilder } from "@/components/ModuleQuoteBuilder";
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
    <div className="min-h-screen bg-[#07070c] text-slate-100">
      {/* Top Announcement Strip */}
      <div className="border-b border-white/10 bg-[#0d0d16] px-4 py-2 text-center text-xs text-slate-300">
        <span className="mr-2 inline-flex items-center rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-300">
          Foxmart OS
        </span>
        Unifica POS, Tienda Online PWA, Cocina (KDS) y Multi-sucursal con{" "}
        <span className="font-semibold text-white">tasa BCV automática</span>.{" "}
        <a
          href="#cotizar"
          className="ml-1 font-semibold text-orange-400 underline-offset-4 hover:underline"
        >
          Arma tu plan →
        </a>
      </div>

      {/* Floating Frosted Navbar */}
      <header className="sticky top-3 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0b12]/80 px-4 py-2.5 shadow-xl backdrop-blur-xl sm:px-5">
          <a href="#" className="flex items-center gap-2.5">
            <span className="bg-gradient-fox flex h-8 w-8 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-md shadow-orange-500/25">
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

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300 md:flex">
            <a href="#problemas" className="transition hover:text-white">
              Por qué Foxmart
            </a>
            <a href="#modulos" className="transition hover:text-white">
              Módulos
            </a>
            <a href="#industrias" className="transition hover:text-white">
              Industrias
            </a>
            <a href="#faq" className="transition hover:text-white">
              Dudas
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#cotizar"
              className="hidden rounded-xl border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 sm:inline-flex"
            >
              Cotizar
            </a>
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-fox inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition hover:brightness-110"
            >
              Solicitar Demo
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero + Interactive Product Tour */}
        <section className="bg-grid-dark relative overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full bg-orange-500/15 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Sistema Comercial Modular · En producción
            </div>

            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              Gestiona tus ventas, inventario y tienda online{" "}
              <span className="text-gradient-fox">sin Excel ni caos.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Punto de Venta (POS), Tienda Online PWA, Cocina (KDS), Delivery y
              Cuentas por Cobrar en un solo sistema modular — con{" "}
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
                className="bg-gradient-fox inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-500/25 transition hover:brightness-110 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Solicitar Demo en Vivo
              </a>
              <a
                href="#cotizar"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                <Layers className="h-4 w-4 text-orange-400" aria-hidden="true" />
                Cotizar según módulos
              </a>
            </div>

            {/* Live Clickable POS + KDS Simulator */}
            <InteractivePosDemo />
          </div>
        </section>

        {/* Capability Marquee */}
        <div className="overflow-hidden border-y border-white/10 bg-[#0b0b12] py-4">
          <div className="animate-marquee gap-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
            {[...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-3 whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Pain Points ("¿Te suena familiar?") */}
        <section id="problemas" className="bg-dots-dark py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                ¿Te suena familiar?
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                A cientos de negocios les pasa lo mismo{" "}
                <span className="text-gradient-fox">hasta que ordenan su operación.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {PAIN_POINTS.map((pain) => (
                <div
                  key={pain.quote}
                  className="rounded-2xl border border-white/10 bg-[#10101a]/90 p-6 transition hover:border-orange-500/40"
                >
                  <h3 className="text-lg font-bold text-white">{pain.quote}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {pain.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Modules Showcase */}
        <section
          id="modulos"
          className="bg-grid-dark relative border-t border-white/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-300">
                Todos los módulos
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Empieza con el núcleo y{" "}
                <span className="text-gradient-fox">
                  activa módulos cuando los necesites.
                </span>
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Explora cada módulo para ver cómo resuelve la operación diaria
                sin sistemas parchados.
              </p>
            </div>

            <InteractiveModuleShowcase />
          </div>
        </section>

        {/* Light Breathing Section: Industries + Local Advantage + Steps */}
        <section
          id="industrias"
          className="bg-gradient-to-b from-[#faf7f2] via-[#fff8f1] to-[#f8f5f0] py-20 text-slate-900 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Hecho para tu industria
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Un solo sistema que se moldea a tu negocio
              </h2>
              <p className="mt-3 text-base text-slate-600">
                No pagas por herramientas que no usas ni te quedas corto cuando
                abres otra sucursal o sumas delivery.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind.title}
                  className="flex flex-col rounded-3xl border border-orange-100 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="bg-gradient-fox flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md shadow-orange-500/20">
                    <ModuleIcon name={ind.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-950">
                    {ind.title}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">
                    {ind.subtitle}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {ind.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {ind.recommendedModules.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-orange-50 px-2.5 py-1 text-[11px] font-semibold text-orange-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Local Advantage Banner */}
            <div className="mt-16 rounded-3xl border border-slate-900/10 bg-[#0b0b12] p-8 text-white shadow-2xl sm:p-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Ventaja local real
                </span>
                <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                  Diseñado para operar en la realidad local
                </h3>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {LOCAL_ADVANTAGES.map((adv) => (
                  <div
                    key={adv.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-bold text-white">{adv.title}</h4>
                      <p className="mt-1 text-sm text-slate-400">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Onboarding 3 Steps */}
            <div className="mt-16">
              <h3 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">
                Arrancas en días, no en meses
              </h3>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <span className="text-gradient-fox text-2xl font-extrabold">
                      {item.step}
                    </span>
                    <h4 className="mt-2 text-base font-bold text-slate-950">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Modular Quote Builder */}
        <section id="cotizar" className="bg-grid-dark py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <ModuleQuoteBuilder />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-[#faf7f2] py-20 text-slate-900 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Preguntas frecuentes
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                ¿Tienes dudas? Resolvemos rápido.
              </h2>
            </div>
            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      {/* Rich Footer */}
      <footer className="border-t border-white/10 bg-[#07070c] py-14 text-sm text-slate-400">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-12 sm:px-6">
          <div className="sm:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="bg-gradient-fox flex h-8 w-8 items-center justify-center rounded-xl text-sm font-extrabold text-white">
                F
              </span>
              <span className="text-lg font-bold text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Sistema comercial modular: Punto de Venta, Tienda Online PWA,
              Inventario multi-sucursal, Cocina (KDS), Delivery y Multimoneda
              con tasa BCV automática.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Un producto desarrollado por{" "}
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-orange-400 hover:underline"
              >
                {SITE_CONFIG.parentCompany}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="sm:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Producto
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#problemas" className="hover:text-white">
                  Por qué Foxmart
                </a>
              </li>
              <li>
                <a href="#modulos" className="hover:text-white">
                  Módulos
                </a>
              </li>
              <li>
                <a href="#industrias" className="hover:text-white">
                  Industrias
                </a>
              </li>
              <li>
                <a href="#cotizar" className="hover:text-white">
                  Cotizador modular
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Contacto comercial
            </p>
            <p className="mt-3 text-xs text-slate-400">
              ¿Quieres verlo funcionando con tus propios productos?
            </p>
            <a
              href={DEMO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-fox mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Solicitar Demo por WhatsApp
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-slate-500 sm:px-6">
          © {new Date().getFullYear()} {SITE_CONFIG.brandName} ·{" "}
          {SITE_CONFIG.parentCompany}. Todos los derechos reservados.
        </div>
      </footer>

      <ScrollTopFab />
    </div>
  );
}

import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { ModuleIcon } from "@/components/ModuleIcon";
import { ModuleQuoteBuilder } from "@/components/ModuleQuoteBuilder";
import { SITE_CONFIG, buildWhatsappUrl } from "@/config/site";
import {
  ADDON_MODULES,
  CORE_MODULES,
  INDUSTRIES,
  LOCAL_ADVANTAGES,
  ONBOARDING_STEPS,
} from "@/data/modules";

const DEMO_WHATSAPP_URL = buildWhatsappUrl(
  "Hola, quiero solicitar una demo en vivo de Foxmart para mi negocio.",
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-base font-extrabold text-white shadow-lg shadow-orange-500/20">
              F
            </span>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="block text-[11px] font-medium text-slate-400">
                by {SITE_CONFIG.parentCompany}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#industrias" className="transition hover:text-white">
              Para quién es
            </a>
            <a href="#modulos" className="transition hover:text-white">
              Módulos
            </a>
            <a href="#ventaja-local" className="transition hover:text-white">
              Ventaja local
            </a>
            <a href="#cotizar" className="transition hover:text-white">
              Cotizar
            </a>
          </nav>

          <a
            href={DEMO_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 sm:text-sm"
          >
            Solicitar Demo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-900 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 py-16 sm:py-24">
          <div
            className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Sistema Comercial Modular · Multi-sucursal & Multimoneda
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
                Controla tus ventas, inventario y tienda online desde un solo
                lugar.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Foxmart unifica{" "}
                <strong className="font-semibold text-white">
                  Punto de Venta (POS), Tienda Online PWA, Inventario, Cocina
                  (KDS) y Delivery
                </strong>{" "}
                en una sola plataforma que se adapta a cómo opera tu negocio, con
                tasa BCV automática y pagos locales integrados.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={DEMO_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Solicitar Demo en Vivo
                </a>
                <a
                  href="#cotizar"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
                >
                  <Layers className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  Cotizar según módulos
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  Sin comisiones por venta
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  Tasa BCV sincronizada
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  Activas solo lo que usas
                </span>
              </div>
            </div>

            {/* Product Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold text-slate-200">
                      Panel Operativo Foxmart
                    </span>
                  </div>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                    Tasa BCV: Sync Auto
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                    <p className="text-[11px] text-slate-400">POS & Turnos</p>
                    <p className="mt-1 text-lg font-bold text-white">
                      Caja Activa
                    </p>
                    <p className="mt-0.5 text-[11px] text-emerald-400">
                      Cobro multimoneda
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                    <p className="text-[11px] text-slate-400">
                      Tienda Online PWA
                    </p>
                    <p className="mt-1 text-lg font-bold text-white">24 / 7</p>
                    <p className="mt-0.5 text-[11px] text-orange-400">
                      Pago Móvil + Transf.
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Módulos conectados en tiempo real
                  </p>
                  {[
                    { label: "Inventario Multi-sucursal", status: "Sincronizado" },
                    { label: "Cocina (KDS) & Delivery", status: "Activable" },
                    { label: "Crédito (CxC) & Proveedores", status: "Activable" },
                    { label: "Equipo de Ventas & Nómina", status: "Activable" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-200">{row.label}</span>
                      <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Para quién es */}
        <section
          id="industrias"
          className="bg-slate-50 py-16 text-slate-900 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Adaptado a tu operación
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Un solo sistema que se moldea a tu tipo de negocio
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
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <ModuleIcon name={ind.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-950">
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
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Módulos: Núcleo + Activables */}
        <section id="modulos" className="bg-white py-16 text-slate-900 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Arquitectura modular
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Núcleo completo + Módulos activables
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Empieza con todo lo necesario para vender en físico y online, y
                activa módulos especializados cuando tu operación lo pida.
              </p>
            </div>

            {/* Núcleo */}
            <h3 className="mt-12 text-sm font-bold uppercase tracking-wider text-slate-500">
              1. Núcleo base (incluido)
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_MODULES.map((mod) => (
                <article
                  key={mod.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-orange-400">
                      <ModuleIcon name={mod.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-950">{mod.name}</h4>
                      <p className="text-xs font-medium text-orange-600">
                        {mod.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {mod.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Módulos Activables */}
            <h3 className="mt-14 text-sm font-bold uppercase tracking-wider text-slate-500">
              2. Módulos activables según tu rubro
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {ADDON_MODULES.map((mod) => (
                <article
                  key={mod.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                      <ModuleIcon name={mod.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-950">{mod.name}</h4>
                      <p className="text-xs font-medium text-slate-500">
                        {mod.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {mod.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Ventaja Local */}
        <section
          id="ventaja-local"
          className="border-y border-slate-800 bg-slate-900 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Ventaja competitiva
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Diseñado para operar en la realidad local
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Los sistemas genéricos extranjeros te obligan a hacer maromas
                con las tasas, los pagos y las comisiones. Foxmart ya lo trae
                resuelto de fábrica.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {LOCAL_ADVANTAGES.map((adv) => (
                <div
                  key={adv.title}
                  className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"
                >
                  <h3 className="text-base font-bold text-white">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo empezamos */}
        <section className="bg-slate-50 py-16 text-slate-900 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Implementación rápida
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                De Excel y chats sueltos a operar en días
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {ONBOARDING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <span className="text-2xl font-extrabold text-orange-500">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cotizador modular y CTA final */}
        <section id="cotizar" className="bg-slate-950 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <ModuleQuoteBuilder />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-10 text-sm text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-semibold text-white">
              {SITE_CONFIG.brandName} · Sistema Comercial Modular
            </p>
            <p className="mt-1 text-xs text-slate-500">
              © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Un producto
              desarrollado por{" "}
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-orange-400 hover:underline"
              >
                {SITE_CONFIG.parentCompany}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs">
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
              className="font-semibold text-orange-400 hover:underline"
            >
              Solicitar Demo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

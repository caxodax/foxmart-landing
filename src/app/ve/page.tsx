import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, ShieldCheck, Store, WifiOff } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/ModuleIcon";
import { PricingSection } from "@/components/PricingSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_CONFIG, buildWhatsappUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Foxmart Venezuela | POS Offline, Tienda Online, BCV y Libros SENIAT 2027",
  description:
    "Sistema administrativo en la nube con POS Offline real, tienda online sin comisiones, tasa BCV automática, IGTF 3%, libros SENIAT (SNAT/2026/00093) y Libro de Inventario Art. 177 RLISLR.",
};

const VE_TRIAL_URL = buildWhatsappUrl(
  "Hola, quiero probar Foxmart Venezuela durante 7 días gratis sin tarjeta.",
);

const VE_PILLARS = [
  {
    icon: WifiOff,
    title: "POS Offline real (no se detiene sin internet)",
    detail:
      "Sigue cobrando en caja cuando falla la conexión o la luz y sincroniza ventas, stock y turnos automáticamente al reconectar.",
  },
  {
    icon: Store,
    title: "Tienda online y app propia (0% comisiones)",
    detail:
      "Tu catálogo conectado al stock real de cada sede, con delivery propio, métodos de pago locales y seguimiento de pedido.",
  },
  {
    icon: BookOpenCheck,
    title: "Libros SENIAT (SNAT/2026/00093) y Art. 177",
    detail:
      "Descarga directa de Libros de Compra y Venta, TXT IVA, XML ISLR, Contingencia Art. 7 y Libro de Inventario Art. 177 RLISLR en Excel (.xlsx) y CSV con costo histórico en Bs.",
  },
  {
    icon: ShieldCheck,
    title: "Tasa BCV automática + IGTF 3% + Gateway EDI",
    detail:
      "Sincronización diaria USD/EUR/VES, cálculo nativo de IGTF 3% en divisas y arquitectura preparada para imprentas digitales autorizadas.",
  },
];

export default function VenezuelaLandingPage() {
  return (
    <div className="min-h-screen bg-[#f2eae0] text-[#1c1917] transition-colors dark:bg-[#0d0d0e] dark:text-[#f4f4f5]">
      <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#141416]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/foxmart/foxmart-logo.png"
              alt="Logo de Foxmart"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-stone-900 dark:text-white">
                {SITE_CONFIG.brandName} Venezuela
              </span>
              <span className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                por {SITE_CONFIG.parentCompany}
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-800 md:flex dark:text-stone-200">
            <a href="#ventajas" className="hover:text-stone-950 dark:hover:text-white">
              Ventajas
            </a>
            <a href="#precios" className="hover:text-stone-950 dark:hover:text-white">
              Precios
            </a>
            <a href="#faq" className="hover:text-stone-950 dark:hover:text-white">
              Preguntas
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={VE_TRIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#f26419] px-3 py-2 text-xs font-bold text-white shadow-sm shadow-[#f26419]/25 transition hover:bg-[#ea580c] sm:px-4 sm:text-sm"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              7 días gratis
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-[#f2eae0] py-14 sm:py-20 dark:bg-[#0d0d0e]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Volver al sitio principal
            </Link>

            <div className="mt-6 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white px-3 py-1 text-xs font-semibold text-[#ea580c] shadow-xs dark:border-[#f26419]/30 dark:bg-[#141416] dark:text-[#fb923c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f26419]" />
                Especial para comercios y PYMES en Venezuela
              </div>
              <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-stone-900 sm:text-5xl dark:text-white">
                En la nube como los modernos, pero sigue cobrando aunque se caiga el internet.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-stone-800 sm:text-lg dark:text-stone-200">
                POS Offline real, tienda online propia sin comisiones, tasa BCV automática, IGTF 3% y libros
                tributarios listos para tu contador bajo Providencia SNAT/2026/00093 y Art. 177 RLISLR.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={VE_TRIAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#f26419] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#f26419]/25 transition hover:bg-[#ea580c]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  Probar 7 días gratis sin tarjeta
                </a>
                <a
                  href="#precios"
                  className="inline-flex min-h-11 items-center rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-bold text-stone-900 transition hover:bg-stone-50 dark:border-white/15 dark:bg-[#141416] dark:text-white dark:hover:bg-white/5"
                >
                  Ver planes ($25 / $50 / $75)
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-stone-700 dark:text-stone-300">
                {[
                  "POS Offline",
                  "BCV + IGTF 3%",
                  "Libros SNAT/2026/00093",
                  "Art. 177 RLISLR (.xlsx)",
                  "Contingencia Art. 7",
                  "Gateway EDI (Imprenta Digital)",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-stone-300/80 bg-white px-3 py-1 dark:border-white/10 dark:bg-[#141416]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="ventajas"
          className="scroll-mt-20 border-t border-stone-200/90 bg-white py-14 sm:py-20 dark:border-white/10 dark:bg-[#141416]"
        >
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6">
            {VE_PILLARS.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="rounded-2xl border border-stone-200 bg-[#f9f6f2] p-6 dark:border-white/10 dark:bg-[#0d0d0e]"
              >
                <Icon className="h-6 w-6 text-[#ea580c] dark:text-[#fb923c]" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-extrabold text-stone-900 dark:text-white">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <PricingSection context="ve" />

        <section id="faq" className="scroll-mt-20 bg-[#f2eae0] py-16 sm:py-20 dark:bg-[#0d0d0e]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-stone-900 sm:text-3xl dark:text-white">
                  Preguntas frecuentes
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                  ¿Dudas sobre facturación, retenciones o migración desde tu sistema actual?
                  Escríbenos y te orientamos paso a paso.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

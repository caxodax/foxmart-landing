import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-display",
});

const SITE_TITLE =
  "Foxmart | Sistema Comercial Modular: Caja, Tienda Online, Inventario y Cocina";
const SITE_DESCRIPTION =
  "Unifica tu Caja (Punto de Venta), Tienda Online lista para el celular, Inventario multi-sucursal, Cocina en vivo, Delivery y Cuentas por Cobrar con tasa BCV automática. Un producto de Foxbyte.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/foxmart-logo.jpg",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_CONFIG.siteUrl,
    siteName: "Foxmart",
    locale: "es_VE",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Foxmart — Sistema Comercial Modular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}
    >
      <body className="antialiased selection:bg-[#f26419] selection:text-white">
        {children}
      </body>
    </html>
  );
}

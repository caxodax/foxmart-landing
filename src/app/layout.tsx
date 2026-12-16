import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const SITE_TITLE =
  "Foxmart | Sistema Comercial Modular: Punto de Venta, Tienda Online e Inventario";
const SITE_DESCRIPTION =
  "Conecta tu tienda física, tienda online, inventario multi-sucursal, cocina, entregas y finanzas multimoneda en una sola plataforma modular. Un producto de Foxbyte.";

export const metadata: Metadata = {
  metadataBase: new URL(new URL(SITE_CONFIG.siteUrl).origin),
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/foxmart/foxmart-logo.png",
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
        url: "/foxmart/og-image.png",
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
    images: ["/foxmart/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="preload"
          href="/foxmart/fonts/plus-jakarta-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/foxmart/fonts/jetbrains-mono-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="selection:bg-[#f26419] selection:text-white">
        {children}
      </body>
    </html>
  );
}

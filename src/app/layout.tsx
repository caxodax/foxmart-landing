import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-mono",
});

const SITE_TITLE =
  "Foxmart | Sistema Comercial Modular: Caja, Tienda Online, Inventario y Cocina";
const SITE_DESCRIPTION =
  "Unifica tu Caja (Punto de Venta), Tienda Online lista para el celular, Inventario multi-sucursal, Cocina en vivo, Delivery y Cuentas por Cobrar con tasa BCV automática. Un producto de Foxbyte.";

export const metadata: Metadata = {
  metadataBase: new URL("https://foxmart-landing.vercel.app"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/foxmart-logo.jpg",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "https://foxmart-landing.vercel.app",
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

const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("foxmart-theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="selection:bg-[#f26419] selection:text-white">
        {children}
      </body>
    </html>
  );
}

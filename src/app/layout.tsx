import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Foxmart | Sistema Comercial Modular: POS, Tienda Online PWA, Inventario y KDS",
  description:
    "Unifica Punto de Venta, Tienda Online PWA, Inventario multi-sucursal, Cocina (KDS), Delivery y Multimoneda con tasa BCV automática. Un producto de Foxbyte.",
  icons: {
    icon: "/foxmart-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={plusJakarta.className}>
      <body className="antialiased selection:bg-[#f26419] selection:text-white">
        {children}
      </body>
    </html>
  );
}

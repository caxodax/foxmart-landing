export const SITE_CONFIG = {
  brandName: "Foxmart",
  parentCompany: "Foxbyte",
  parentUrl: "https://foxbyte-chi.vercel.app/",
  // Reemplaza con tu número de WhatsApp en formato internacional sin '+' ni espacios (ej. "584128505629")
  whatsappNumber: "584120000000",
} as const;

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

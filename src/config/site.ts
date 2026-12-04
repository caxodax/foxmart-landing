export const SITE_CONFIG = {
  brandName: "Foxmart",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://foxmart.app",
  parentCompany: "Foxbyte",
  parentUrl: "https://foxbyte-chi.vercel.app/",
  whatsappNumber: "584228694464",
} as const;

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

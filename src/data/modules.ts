export type IconName =
  | "store"
  | "shopping-bag"
  | "boxes"
  | "refresh-cw"
  | "bar-chart"
  | "utensils"
  | "truck"
  | "wallet"
  | "users"
  | "building"
  | "smartphone"
  | "shield-check"
  | "spreadsheet"
  | "calculator"
  | "chat"
  | "file-text"
  | "globe";

export type BranchTier = "1" | "2-5" | "6+";

export interface ModuleItem {
  id: string;
  name: string;
  tagline: string;
  icon: IconName;
}

export interface IndustryPreset {
  id: "retail" | "food" | "distribution";
  shortLabel: string;
  title: string;
  summary: string;
  defaultBranches: BranchTier;
  defaultAddons: string[];
  includedTags: string[];
  icon: IconName;
}

export interface FlowNode {
  icon: IconName;
  label: string;
  tag: string;
}

export interface PainPoint {
  step: string;
  icon: IconName;
  trigger: string;
  hint: string;
  brokenNodes: [FlowNode, FlowNode, FlowNode];
  brokenStat: string;
  brokenCaption: string;
  syncedNodes: [FlowNode, FlowNode, FlowNode];
  syncedStat: string;
  syncedCaption: string;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    step: "01",
    icon: "shopping-bag",
    trigger: "Entra una venta",
    hint: "Mostrador + tienda online",
    brokenNodes: [
      { icon: "store", label: "Caja vende último par", tag: "Aislado" },
      { icon: "spreadsheet", label: "Excel sin actualizar", tag: "Desfase" },
      { icon: "chat", label: "Web lo vuelve a vender", tag: "Quiebre" },
    ],
    brokenStat: "45 min",
    brokenCaption: "perdidos contando estantes a mano",
    syncedNodes: [
      { icon: "store", label: "Venta en caja (−1 ud)", tag: "Registrado" },
      { icon: "boxes", label: "Stock central en vivo", tag: "18 uds" },
      { icon: "globe", label: "Web y sedes al día", tag: "En vivo" },
    ],
    syncedStat: "0.2 seg",
    syncedCaption: "existencias exactas en cada canal",
  },
  {
    step: "02",
    icon: "refresh-cw",
    trigger: "Cambia la divisa",
    hint: "Precios y cobros mixtos",
    brokenNodes: [
      { icon: "refresh-cw", label: "Cambia tasa del día", tag: "Manual" },
      { icon: "calculator", label: "Calculadora en caja", tag: "Lento" },
      { icon: "file-text", label: "Lista PDF desfasada", tag: "Pérdida" },
    ],
    brokenStat: "−8% margen",
    brokenCaption: "fuga en redondeos y precios viejos",
    syncedNodes: [
      { icon: "refresh-cw", label: "Tasa actualizada sola", tag: "Auto" },
      { icon: "globe", label: "Catálogo y caja al día", tag: "Exacto" },
      { icon: "wallet", label: "Efectivo + pago local", tag: "Cuadrado" },
    ],
    syncedStat: "5 seg",
    syncedCaption: "cobro multimoneda sin calculadora",
  },
  {
    step: "03",
    icon: "truck",
    trigger: "Pedido o crédito",
    hint: "Entregas y cuentas claras",
    brokenNodes: [
      { icon: "chat", label: "38 chats pendientes", tag: "Disperso" },
      { icon: "truck", label: "Pedido incompleto", tag: "Retraso" },
      { icon: "file-text", label: "Abono en cuaderno", tag: "Olvido" },
    ],
    brokenStat: "Caos diario",
    brokenCaption: "pedidos sueltos y saldos sin cruzar",
    syncedNodes: [
      { icon: "smartphone", label: "Pedido web directo", tag: "Completo" },
      { icon: "truck", label: "Cocina o ruta activa", tag: "En curso" },
      { icon: "shield-check", label: "Crédito en su ficha", tag: "Al día" },
    ],
    syncedStat: "0 pérdidas",
    syncedCaption: "trazabilidad del pedido al cobro",
  },
  {
    step: "04",
    icon: "bar-chart",
    trigger: "Cierre de noche",
    hint: "Arqueo y utilidad real",
    brokenNodes: [
      { icon: "file-text", label: "Facturas y vouchers", tag: "A mano" },
      { icon: "spreadsheet", label: "Cruzar hojas por sede", tag: "Error" },
      { icon: "bar-chart", label: "Utilidad a ciegas", tag: "Tarde" },
    ],
    brokenStat: "2+ horas",
    brokenCaption: "cada noche cuadrando cuentas",
    syncedNodes: [
      { icon: "shield-check", label: "Turno cerrado en caja", tag: "Listo" },
      { icon: "building", label: "Consolidado por sede", tag: "En vivo" },
      { icon: "bar-chart", label: "Margen en tu celular", tag: "Claro" },
    ],
    syncedStat: "2 min",
    syncedCaption: "cierre cuadrado desde donde estés",
  },
];

export const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: "retail",
    shortLabel: "Tienda / Retail",
    title: "Tiendas, Retail y Showroom",
    summary:
      "Cobra rápido en mostrador y vende 24/7 desde tu propia tienda online con stock sincronizado y 0% comisión.",
    defaultBranches: "1",
    defaultAddons: [],
    includedTags: ["1 sede", "Núcleo base completo"],
    icon: "shopping-bag",
  },
  {
    id: "food",
    shortLabel: "Restaurante / Café",
    title: "Restaurantes, Cafés y Delivery",
    summary:
      "Menú con extras y modificadores, pantalla de cocina en vivo y entregas rastreadas puerta a puerta.",
    defaultBranches: "1",
    defaultAddons: ["food-service", "delivery"],
    includedTags: ["1 sede", "+ Cocina en vivo", "+ Delivery"],
    icon: "utensils",
  },
  {
    id: "distribution",
    shortLabel: "Distribuidora / Sedes",
    title: "Distribuidoras y Multi-sucursal",
    summary:
      "Control de varias sedes, traslados de mercancía, cuentas por cobrar/pagar y comisiones de vendedores.",
    defaultBranches: "2-5",
    defaultAddons: ["credit-payables"],
    includedTags: ["2–5 sedes", "+ Créditos y Nómina"],
    icon: "building",
  },
];

export const CORE_MODULES: ModuleItem[] = [
  {
    id: "storefront",
    name: "Tienda Online + App en el celular",
    tagline: "Tu propio canal de ventas sin comisiones",
    icon: "smartphone",
  },
  {
    id: "pos",
    name: "Punto de Venta (Caja) y Turnos",
    tagline: "Cobro ágil en mostrador sin filas",
    icon: "store",
  },
  {
    id: "inventory",
    name: "Inventario y Multi-sucursal",
    tagline: "Stock real por cada sede",
    icon: "boxes",
  },
];

export const ADDON_MODULES: ModuleItem[] = [
  {
    id: "food-service",
    name: "Cocina en vivo y Comandas",
    tagline: "Para restaurantes, cafés y comida rápida",
    icon: "utensils",
  },
  {
    id: "delivery",
    name: "Delivery y Flota Propia",
    tagline: "Entregas rastreadas de puerta a puerta",
    icon: "truck",
  },
  {
    id: "credit-payables",
    name: "Créditos, Proveedores y Nómina",
    tagline: "Control financiero y de equipo en multimoneda",
    icon: "wallet",
  },
];

export const ONBOARDING_STEPS = [
  {
    step: "01",
    timeframe: "Día 1",
    title: "Diagnóstico operativo",
    description:
      "Revisamos cómo vendes hoy y activamos únicamente los módulos que tu negocio necesita.",
  },
  {
    step: "02",
    timeframe: "24–48 h",
    title: "Catálogo, moneda y marca",
    description:
      "Cargamos tus productos, sucursales, tasas de cambio, pagos locales y dominio propio.",
  },
  {
    step: "03",
    timeframe: "Día 3",
    title: "Equipo vendiendo en vivo",
    description:
      "Capacitamos a tus cajeros y sales a cobrar en físico y online sin frenar tu operación.",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "PLATAFORMA",
    question: "¿Tengo que pagar por módulos que no necesito?",
    answer:
      "No. Foxmart funciona con un núcleo base (Tienda Online y App móvil, Punto de Venta, Inventario y Multimoneda) y activas únicamente los módulos que tu negocio requiera hoy, como Cocina en vivo, Delivery, Créditos o Nómina.",
  },
  {
    category: "PAÍSES Y MONEDAS",
    question: "¿Funciona en cualquier país y soporta múltiples monedas?",
    answer:
      "Sí. Puedes operar en una sola moneda local o en esquema bimonetario/multimoneda con sincronización automática de tasas de cambio y métodos de pago adaptados a tu país.",
  },
  {
    category: "COMISIONES",
    question: "¿Foxmart cobra comisión por cada venta en la tienda online?",
    answer:
      "Cero comisiones por venta. Tu tienda online y app móvil son tu canal propio; el dinero de cada pedido va directo a las cuentas de tu empresa.",
  },
  {
    category: "IMPLEMENTACIÓN",
    question: "¿Cuánto tiempo toma adaptarlo y ponerlo en marcha?",
    answer:
      "Al ser un sistema modular ya probado en producción, configuramos tu entorno, catálogo, monedas y sucursales en cuestión de días, adaptado a las reglas de tu negocio.",
  },
];

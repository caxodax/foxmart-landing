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

export type PhoneSlideId =
  | "analytics"
  | "retail"
  | "food"
  | "distribution"
  | "tracker";

export interface PhoneSlide {
  id: PhoneSlideId;
  icon: IconName;
  title: string;
  shortDesc: string;
  caption: string;
  activeTab: "Ventas" | "Catálogo" | "Pedidos" | "Resumen";
  presetLabel: string;
  defaultBranches: BranchTier;
  defaultAddons: string[];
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

export const PHONE_SHOWCASE_SLIDES: PhoneSlide[] = [
  {
    id: "analytics",
    icon: "bar-chart",
    title: "Ventas por hora y cierre",
    shortDesc: "Gráfica del día, canal más rentable y arqueo en vivo desde tu celular.",
    caption:
      "Miras en qué hora y en qué canal se movió tu caja sin abrir Excel.",
    activeTab: "Resumen",
    presetLabel: "Control y reportes",
    defaultBranches: "1",
    defaultAddons: [],
  },
  {
    id: "retail",
    icon: "shopping-bag",
    title: "Caja y stock por variantes",
    shortDesc: "Descuenta tallas y colores al cobrar con inventario real por sucursal.",
    caption:
      "Vendes por talla, color o referencia con precio multimoneda al día.",
    activeTab: "Catálogo",
    presetLabel: "Tienda / Retail",
    defaultBranches: "1",
    defaultAddons: [],
  },
  {
    id: "food",
    icon: "utensils",
    title: "Comandas y pantalla de cocina",
    shortDesc: "Recibe mesas y pedidos con extras directo en cocina sin papel ni filas.",
    caption:
      "Envías platos personalizados directo a cocina y cobras sin filas.",
    activeTab: "Ventas",
    presetLabel: "Restaurante / Café",
    defaultBranches: "1",
    defaultAddons: ["food-service", "delivery"],
  },
  {
    id: "distribution",
    icon: "building",
    title: "Multi-sucursal, traslados y créditos",
    shortDesc: "Mueve mercancía entre sedes y controla cuentas por cobrar al centavo.",
    caption:
      "Controlas varias sedes, cuentas por cobrar y abonos en un solo panel.",
    activeTab: "Resumen",
    presetLabel: "Distribuidora / Sedes",
    defaultBranches: "2-5",
    defaultAddons: ["credit-payables"],
  },
  {
    id: "tracker",
    icon: "truck",
    title: "Despacho y entregas en vivo",
    shortDesc:
      "Asigna repartidores propios, confirma salidas y avisa al cliente sin saturar tu chat.",
    caption:
      "Controlas cada entrega desde que sale de tienda hasta la puerta del cliente.",
    activeTab: "Pedidos",
    presetLabel: "Tienda + Delivery",
    defaultBranches: "1",
    defaultAddons: ["delivery"],
  },
];

export interface PricingPlan {
  id: "STARTER" | "GROWTH" | "ENTERPRISE";
  name: string;
  tagline: string;
  monthlyUsd: number;
  yearlyUsd: number;
  highlighted?: boolean;
  limits: string[];
  features: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "STARTER",
    name: "Emprende",
    tagline: "Para 1 tienda o emprendimiento que vende en mostrador y online.",
    monthlyUsd: 25,
    yearlyUsd: 250,
    limits: [
      "1 sucursal · 1 caja POS",
      "Hasta 3 usuarios",
      "Hasta 500 productos",
    ],
    features: [
      "Tienda online + App móvil (0% comisión)",
      "Punto de Venta Offline real",
      "Multimoneda automática y tasa BCV",
      "Delivery y equipo de ventas",
      "Libros SENIAT (SNAT/2026/00093) y Art. 177",
    ],
    ctaLabel: "Probar 7 días gratis",
  },
  {
    id: "GROWTH",
    name: "Comercio",
    tagline: "Para negocios con crédito, compras, lotes, cocina KDS o dominio propio.",
    monthlyUsd: 50,
    yearlyUsd: 500,
    highlighted: true,
    limits: [
      "Hasta 3 sucursales · 3 cajas POS",
      "Hasta 8 usuarios",
      "Hasta 3.000 productos",
    ],
    features: [
      "Todo lo de Emprende",
      "Cocina en vivo (KDS), mesas y agotados 86",
      "Créditos CxC (apartados y BNPL/Cashea)",
      "Proveedores CxP, lotes FIFO/FEFO y nómina",
      "Citas/reservas y dominio propio",
    ],
    ctaLabel: "Probar 7 días gratis",
  },
  {
    id: "ENTERPRISE",
    name: "Cadena",
    tagline: "Para cadenas multi-sucursal, distribuidoras y operación de alto volumen.",
    monthlyUsd: 75,
    yearlyUsd: 750,
    limits: [
      "Hasta 10 sucursales · 10 cajas POS",
      "Hasta 25 usuarios",
      "Hasta 10.000 productos (ilimitados bajo acuerdo)",
    ],
    features: [
      "Todo lo de Comercio",
      "Traslados 3D entre sedes y cuarentena",
      "Múltiples bodegas y alto almacenamiento",
      "Soporte prioritario y acompañamiento",
      "Listo para operación a gran escala",
    ],
    ctaLabel: "Probar 7 días gratis",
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

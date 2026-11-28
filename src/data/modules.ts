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
  | "shield-check";

export interface ModuleItem {
  id: string;
  tabLabel: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  icon: IconName;
  badge: string;
}

export interface IndustryItem {
  title: string;
  subtitle: string;
  description: string;
  recommendedModules: string[];
  ctaLabel: string;
  icon: IconName;
}

export interface PainPoint {
  category: string;
  icon: IconName;
  quote: string;
  detail: string;
  solution: string;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    category: "INVENTARIO",
    icon: "boxes",
    quote: "“No sé qué inventario queda realmente”",
    detail:
      "Vendes en tienda física y por WhatsApp al mismo tiempo, y al final del día los números no cuadran entre sucursales.",
    solution: "Stock descontado en vivo en cada venta.",
  },
  {
    category: "TASA BCV",
    icon: "refresh-cw",
    quote: "“Actualizo precios a mano con cada tasa”",
    detail:
      "Calcular montos en bolívares y divisas en cada cobro genera errores de caja, descuadres y clientes esperando.",
    solution: "Tasa BCV sincronizada automáticamente.",
  },
  {
    category: "CAJA Y EXCEL",
    icon: "wallet",
    quote: "“El Excel y los cuadernos ya no dan abasto”",
    detail:
      "Cuentas por cobrar anotadas aparte, pedidos en chats sueltos y cierres de caja que toman horas cada noche.",
    solution: "Caja, créditos y pedidos en un solo panel.",
  },
  {
    category: "RENTABILIDAD",
    icon: "bar-chart",
    quote: "“No sé si gano o solo roto mercancía”",
    detail:
      "Sin reportes claros por sede, vendedor o producto, tomar decisiones de compra o expansión se vuelve adivinar.",
    solution: "Reportes diarios de ventas y margen real.",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    title: "Tiendas y Retail",
    subtitle: "Físico + Online sincronizado",
    description:
      "Cobra rápido en mostrador y vende 24/7 desde tu propia tienda online (accesible como app desde el celular), sin pagar comisiones por pedido.",
    recommendedModules: ["Punto de Venta", "Tienda Online y App", "Inventario"],
    ctaLabel: "Cotizar para mi tienda",
    icon: "shopping-bag",
  },
  {
    title: "Restaurantes, Cafés y Delivery",
    subtitle: "Cocina, combos y entregas",
    description:
      "Envía comandas directo a pantalla de cocina en vivo, arma combos con modificadores por plato y divide cuentas por mesero.",
    recommendedModules: ["Cocina en vivo", "Punto de Venta", "Delivery"],
    ctaLabel: "Cotizar para mi restaurante",
    icon: "utensils",
  },
  {
    title: "Distribuidoras y Multi-sucursal",
    subtitle: "Control total entre sedes",
    description:
      "Administra múltiples sucursales, transfiere mercancía entre tiendas, controla cuentas por cobrar/pagar y mide comisiones de vendedores.",
    recommendedModules: ["Multi-sucursal", "Créditos y Proveedores", "Vendedores"],
    ctaLabel: "Cotizar para mi empresa",
    icon: "building",
  },
];

export const CORE_MODULES: ModuleItem[] = [
  {
    id: "storefront",
    tabLabel: "Tienda y App",
    badge: "Núcleo incluido",
    name: "Tienda Online + App en el celular",
    tagline: "Tu propio canal de ventas sin comisiones",
    description:
      "Catálogo web rápido que tus clientes guardan como una app en su teléfono sin complicaciones, con variantes, carrito, seguimiento de pedidos y pagos locales.",
    highlights: [
      "Pago Móvil y Transferencia listos para copiar en el checkout",
      "Rastreo en vivo del estado del pedido para el cliente",
      "Se instala directo desde el navegador sin depender de App Store",
    ],
    icon: "smartphone",
  },
  {
    id: "pos",
    tabLabel: "POS y Caja",
    badge: "Núcleo incluido",
    name: "Punto de Venta (POS) y Turnos",
    tagline: "Cobro ágil en mostrador sin filas",
    description:
      "Interfaz diseñada para cobrar en segundos con apertura y cierre de turnos, pagos mixtos en multimoneda y descuento automático de stock.",
    highlights: [
      "Control estricto de apertura, arqueo y cierre de caja",
      "Cobro mixto (efectivo, Pago Móvil, punto, divisa)",
      "Descuento automático de inventario por variante",
    ],
    icon: "store",
  },
  {
    id: "inventory",
    tabLabel: "Inventario",
    badge: "Núcleo incluido",
    name: "Inventario y Multi-sucursal",
    tagline: "Stock real por cada sede",
    description:
      "Controla productos, categorías, alertas de inventario bajo y transferencias entre tus sucursales desde un solo panel.",
    highlights: [
      "Alertas tempranas antes de quedarte sin stock",
      "Transferencias auditadas entre sucursales",
      "Precios y tasa BCV sincronizados automáticamente",
    ],
    icon: "boxes",
  },
];

export const ADDON_MODULES: ModuleItem[] = [
  {
    id: "food-service",
    tabLabel: "Cocina KDS",
    badge: "Módulo activable",
    name: "Food Service & Pantalla de Cocina (KDS)",
    tagline: "Para restaurantes, cafés y comida rápida",
    description:
      "Pantalla KDS en cocina con tickets en vivo, recuperación de órdenes, personalización de platos/combos por receta y división de cuentas.",
    highlights: [
      "KDS en tiempo real para cocina y barra",
      "Modificadores, combos y recetas por variante",
      "División de cuentas por mesero y validación de orden",
    ],
    icon: "utensils",
  },
  {
    id: "delivery",
    tabLabel: "Delivery",
    badge: "Módulo activable",
    name: "Delivery y Flota Propia",
    tagline: "Entregas rastreadas de puerta a puerta",
    description:
      "Asigna repartidores propios, controla pedidos en ruta y mantén informado al cliente desde que sale de tienda hasta que recibe.",
    highlights: [
      "Asignación y control de repartidores propios",
      "Estados en ruta, entregado y confirmación",
      "Seguimiento en tiempo real para tu cliente",
    ],
    icon: "truck",
  },
  {
    id: "credit-payables",
    tabLabel: "CxC / CxP",
    badge: "Módulo activable",
    name: "Crédito (CxC), Proveedores (CxP) y Nómina",
    tagline: "Control financiero y de equipo en multimoneda",
    description:
      "Administra ventas a crédito y abonos (CxC), deudas a proveedores (CxP), comisiones de vendedores y recibos de nómina en un solo lugar.",
    highlights: [
      "Cuentas por cobrar y abonos en multimoneda",
      "Control de pagos a proveedores (CxP)",
      "Equipo de ventas y recibos de nómina (RRHH)",
    ],
    icon: "wallet",
  },
];

export const ALL_SHOWCASE_MODULES: ModuleItem[] = [
  ...CORE_MODULES,
  ...ADDON_MODULES,
];

export const LOCAL_ADVANTAGES = [
  {
    title: "Tasa BCV sincronizada automáticamente",
    description:
      "Olvídate de actualizar precios a mano cada mañana o perder margen por cambios de tasa.",
  },
  {
    title: "Pago Móvil y Transferencias integrados",
    description:
      "Tu cliente ve los datos listos para copiar y reportar su comprobante directo en el checkout.",
  },
  {
    title: "Sin comisiones por cada venta",
    description:
      "Tu tienda online es tuya. No pagas porcentajes sobre tu facturación ni dependes de terceros.",
  },
  {
    title: "Crece por módulos según tu ritmo",
    description:
      "Empiezas con POS + Tienda Online y activas Cocina, Delivery, CxC o Nómina cuando los necesites.",
  },
];

export const ONBOARDING_STEPS = [
  {
    step: "01",
    timeframe: "Día 1",
    title: "Diagnóstico rápido",
    description:
      "Revisamos cómo vendes hoy y seleccionamos únicamente los módulos que tu operación necesita.",
  },
  {
    step: "02",
    timeframe: "24–48 horas",
    title: "Configuración y carga",
    description:
      "Adaptamos tu catálogo, sucursales, tasas, métodos de pago y dominio propio.",
  },
  {
    step: "03",
    timeframe: "En producción",
    title: "Arranque con tu equipo",
    description:
      "Capacitamos a tu personal y sales a vender en físico y online en días, no en meses.",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "PLATAFORMA",
    question: "¿Tengo que pagar por módulos que no necesito?",
    answer:
      "No. Foxmart funciona con un núcleo base (Tienda Online PWA, POS, Inventario y Multimoneda BCV) y activas únicamente los módulos que tu negocio requiera hoy, como Cocina (KDS), Delivery, CxC/CxP o Nómina.",
  },
  {
    category: "PAGOS Y TASAS",
    question: "¿Cómo maneja la tasa BCV y los pagos en Bs. y divisas?",
    answer:
      "El sistema sincroniza automáticamente la tasa BCV y mantiene consistencia multimoneda en precios, cobros mixtos, cierres de caja y cuentas por cobrar o pagar.",
  },
  {
    category: "COMISIONES",
    question: "¿Foxmart cobra comisión por cada venta en la tienda online?",
    answer:
      "Cero comisiones por venta. Tu tienda online PWA es tu canal propio, con Pago Móvil y Transferencia integrados directamente hacia tus cuentas.",
  },
  {
    category: "IMPLEMENTACIÓN",
    question: "¿Cuánto tiempo toma adaptarlo y ponerlo en marcha?",
    answer:
      "Al ser un sistema modular ya probado en producción, configuramos tu entorno, catálogo y sucursales en cuestión de días, adaptado a las reglas de tu negocio.",
  },
];

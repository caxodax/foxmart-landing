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
  step: string;
  area: string;
  fragmented: string;
  outcomeTitle: string;
  outcomeDetail: string;
}

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const PAIN_POINTS: PainPoint[] = [
  {
    step: "01",
    area: "Inventario y canales",
    fragmented:
      "Vendes en mostrador y por WhatsApp o web al mismo tiempo; terminas ofreciendo productos agotados o contando estantes a mano.",
    outcomeTitle: "Un solo stock en tiempo real.",
    outcomeDetail:
      "Cada venta física, pedido online o traslado entre sucursales descuenta existencias al instante.",
  },
  {
    step: "02",
    area: "Precios y divisas",
    fragmented:
      "Compras mercancía en una moneda y cobras en otra; rehacer listas a mano frena la fila y deja pérdidas por redondeo.",
    outcomeTitle: "Conversión automática al cobrar.",
    outcomeDetail:
      "Cobras en moneda local, divisas o pagos mixtos con tasas al día y sin tocar calculadora.",
  },
  {
    step: "03",
    area: "Pedidos y créditos",
    fragmented:
      "Pedidos dispersos en chats, comandas incompletas y cuentas por cobrar anotadas en hojas aparte que nadie cruza.",
    outcomeTitle: "Flujo conectado de punta a punta.",
    outcomeDetail:
      "El pedido entra listo para preparar o despachar y cada crédito o abono queda ligado al cliente.",
  },
  {
    step: "04",
    area: "Cierres y margen",
    fragmented:
      "Horas cuadrando turnos por la noche y semanas adivinando qué tienda, vendedor o categoría realmente deja ganancia.",
    outcomeTitle: "Arqueo rápido y utilidad clara.",
    outcomeDetail:
      "Cierras turno en minutos y consultas ventas, rotación y márgenes por sede desde tu teléfono.",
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
      "Catálogo web rápido que tus clientes guardan como una app en su teléfono sin complicaciones, con variantes, carrito, seguimiento de pedidos y métodos de pago locales.",
    highlights: [
      "Pagos por transferencia, QR, tarjeta o contraentrega configurables",
      "Rastreo en vivo del estado del pedido para el cliente",
      "Se instala directo desde el navegador sin depender de tiendas de apps",
    ],
    icon: "smartphone",
  },
  {
    id: "pos",
    tabLabel: "Caja y Turnos",
    badge: "Núcleo incluido",
    name: "Punto de Venta (Caja) y Turnos",
    tagline: "Cobro ágil en mostrador sin filas",
    description:
      "Interfaz diseñada para cobrar en segundos con apertura y cierre de turnos, pagos combinados en una o varias monedas y descuento inmediato de stock.",
    highlights: [
      "Control estricto de apertura, arqueo y cierre de caja",
      "Cobro combinado (efectivo, tarjeta, transferencia, divisa)",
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
      "Controla productos, categorías, alertas de inventario bajo y transferencias entre tus sucursales o almacenes desde un solo panel.",
    highlights: [
      "Alertas tempranas antes de quedarte sin stock",
      "Transferencias auditadas entre sucursales y bodegas",
      "Precios y multimoneda sincronizados en todo el catálogo",
    ],
    icon: "boxes",
  },
];

export const ADDON_MODULES: ModuleItem[] = [
  {
    id: "food-service",
    tabLabel: "Cocina en vivo",
    badge: "Módulo activable",
    name: "Cocina en vivo y Comandas",
    tagline: "Para restaurantes, cafés y comida rápida",
    description:
      "Pantalla de cocina con tickets en vivo, recuperación de órdenes, personalización de platos y combos por receta y división de cuentas.",
    highlights: [
      "Pantalla de comandas en tiempo real para cocina y barra",
      "Modificadores, combos y recetas por plato",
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
    tabLabel: "Créditos y Nómina",
    badge: "Módulo activable",
    name: "Créditos, Proveedores y Nómina",
    tagline: "Control financiero y de equipo en multimoneda",
    description:
      "Administra ventas a crédito y abonos de clientes, deudas con proveedores, comisiones de vendedores y recibos de nómina en un solo lugar.",
    highlights: [
      "Cuentas por cobrar y abonos en bolívares o divisas",
      "Control de pagos pendientes a proveedores",
      "Comisiones por vendedor y recibos de nómina",
    ],
    icon: "wallet",
  },
];

export const ALL_SHOWCASE_MODULES: ModuleItem[] = [
  ...CORE_MODULES,
  ...ADDON_MODULES,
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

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
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  icon: IconName;
}

export interface IndustryItem {
  title: string;
  subtitle: string;
  description: string;
  recommendedModules: string[];
  icon: IconName;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    title: "Tiendas y Retail",
    subtitle: "Físico + Online sin fricción",
    description:
      "Cobra rápido en mostrador con POS y vende 24/7 desde tu propia tienda online instalable, con inventario sincronizado al instante.",
    recommendedModules: ["Punto de Venta (POS)", "Tienda Online PWA", "Inventario"],
    icon: "shopping-bag",
  },
  {
    title: "Restaurantes y Dark Kitchens",
    subtitle: "Cocina y pedidos bajo control",
    description:
      "Envía comandas directo a pantalla de cocina (KDS), gestiona combos y modificadores por variante y divide cuentas por mesero.",
    recommendedModules: ["Food Service & KDS", "POS", "Delivery"],
    icon: "utensils",
  },
  {
    title: "Distribuidoras y Multi-sucursal",
    subtitle: "Control total entre sedes",
    description:
      "Administra múltiples sucursales, transfiere stock entre tiendas, controla cuentas por cobrar/pagar y mide comisiones de vendedores.",
    recommendedModules: ["Multi-sucursal", "CxC / CxP", "Equipo de Ventas"],
    icon: "building",
  },
];

export const CORE_MODULES: ModuleItem[] = [
  {
    id: "storefront",
    name: "Tienda Online + App PWA",
    tagline: "Vende sin comisiones por pedido",
    description:
      "Catálogo web rápido e instalable en el teléfono de tus clientes, con variantes, carrito, seguimiento de pedidos y pagos locales integrados.",
    highlights: [
      "Pago Móvil y Transferencia integrados",
      "Seguimiento de pedido en tiempo real",
      "Instalable como app (PWA) sin App Store",
    ],
    icon: "smartphone",
  },
  {
    id: "pos",
    name: "Punto de Venta (POS) y Caja",
    tagline: "Cobro ágil en mostrador",
    description:
      "Interfaz rápida para cajeros con apertura y cierre de turnos, múltiples métodos de pago y emisión de comprobantes.",
    highlights: [
      "Control estricto de turnos de caja",
      "Cobro mixto en múltiples monedas",
      "Descuento automático de inventario",
    ],
    icon: "store",
  },
  {
    id: "inventory",
    name: "Inventario y Multi-sucursal",
    tagline: "Stock real por sede",
    description:
      "Gestiona productos, categorías, alertas de stock bajo y transferencias de mercancía entre tus distintas sucursales.",
    highlights: [
      "Alertas tempranas de bajo inventario",
      "Transferencias entre sucursales",
      "Control centralizado por sede",
    ],
    icon: "boxes",
  },
  {
    id: "multicurrency",
    name: "Multimoneda y Tasa BCV",
    tagline: "Operación local sin cálculos manuales",
    description:
      "Sincronización automática de tasa BCV y manejo consistente de precios, ventas, créditos y reportes en moneda local y divisa.",
    highlights: [
      "Sincronización automática de tasa BCV",
      "Precios y cierres sin descuadres",
      "Compatible con pagos locales y divisa",
    ],
    icon: "refresh-cw",
  },
  {
    id: "reports",
    name: "Clientes, Órdenes y Reportes",
    tagline: "Visibilidad diaria del negocio",
    description:
      "Centraliza el historial de cada cliente, el estado de tus pedidos y los reportes clave para decidir con datos reales.",
    highlights: [
      "Historial completo de pedidos",
      "Base de datos de clientes",
      "Reportes operativos en tiempo real",
    ],
    icon: "bar-chart",
  },
];

export const ADDON_MODULES: ModuleItem[] = [
  {
    id: "food-service",
    name: "Food Service & Pantalla de Cocina (KDS)",
    tagline: "Para restaurantes, cafés y comida rápida",
    description:
      "Pantalla KDS en cocina con tickets en vivo, recuperación de órdenes, personalización de platos/combos por receta y división de cuentas.",
    highlights: [
      "KDS en tiempo real para cocina",
      "Modificadores, combos y recetas por variante",
      "División de cuentas por mesero",
    ],
    icon: "utensils",
  },
  {
    id: "delivery",
    name: "Delivery y Flota Propia",
    tagline: "Entregas rastreadas de puerta a puerta",
    description:
      "Asigna repartidores, controla pedidos en ruta y mantén informado al cliente desde que sale de tienda hasta que recibe.",
    highlights: [
      "Gestión de repartidores propios",
      "Estados en ruta y entregado",
      "Rastreo directo para el cliente",
    ],
    icon: "truck",
  },
  {
    id: "credit-payables",
    name: "Crédito (CxC) y Proveedores (CxP)",
    tagline: "Control financiero en multimoneda",
    description:
      "Administra ventas a crédito, abonos y saldos de clientes (Cuentas por Cobrar) junto con tus deudas a proveedores (Cuentas por Pagar).",
    highlights: [
      "Historial de abonos y saldos pendientes",
      "Cuentas por pagar a proveedores",
      "Estándar multimoneda sin desfases",
    ],
    icon: "wallet",
  },
  {
    id: "sales-payroll",
    name: "Equipo de Ventas y Nómina (RRHH)",
    tagline: "Tu equipo y tus pagos ordenados",
    description:
      "Registra ventas por asesor o vendedor y gestiona personal, recibos de pago y reportes de nómina desde el mismo panel.",
    highlights: [
      "Seguimiento por vendedor",
      "Gestión de personal y roles",
      "Recibos y reportes de nómina",
    ],
    icon: "users",
  },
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
      "Tu cliente ve los datos listos para copiar y reportar su pago directo en el checkout.",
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
    title: "Diagnóstico rápido",
    description:
      "Vemos cómo vendes hoy y seleccionamos únicamente los módulos que tu operación necesita.",
  },
  {
    step: "02",
    title: "Configuración y carga",
    description:
      "Adaptamos tu catálogo, sucursales, tasas, métodos de pago y dominio propio.",
  },
  {
    step: "03",
    title: "Arranque en producción",
    description:
      "Capacitamos a tu equipo y sales a vender en físico y online en días, no en meses.",
  },
];

export const site = {
  name: "StockTech",
  title: "StockTech — Sistema de gestión de inventario y ventas",
  description:
    "StockTech centraliza inventario, ventas, clientes y facturación para negocios. Controla el stock en tiempo real y factura en segundos.",
  //url: import.meta.env.PUBLIC_APP_URL ?? "http://localhost:4200/login",
  //appUrl: import.meta.env.PUBLIC_APP_URL ?? "http://localhost:4200/login",
};

export const nav = [
  { href: "#", label: "Inicio" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#planes", label: "Planes" },
  { href: "#equipo", label: "Equipo" },
  { href: "#contacto", label: "Contacto" },
];

export const stats = [
  { label: "Inventario en tiempo real", text: "Stock actualizado con cada entrada, salida o ajuste." },
  { label: "Alertas de stock bajo", text: "Avisos cuando un producto baja del mínimo." },
  { label: "Facturación en segundos", text: "Facturas con numeración consecutiva e impuestos." },
  { label: "Acceso seguro", text: "Ingreso protegido para mantener tu información a salvo." },
];

export const features = [
  {
    title: "Inventario y productos",
    text: "Registra productos con código, categoría, costo, precio y proveedor. Consulta el stock actual y recibe alertas cuando baja del mínimo.",
  },
  {
    title: "Ventas",
    text: "Genera ventas en segundos, aplica descuentos e impuestos y descuenta el inventario automáticamente.",
  },
  {
    title: "Facturación",
    text: "Emite facturas con numeración consecutiva, método de pago y datos del cliente.",
  },
  {
    title: "Clientes",
    text: "Administra clientes con tipo y número de documento, contacto y dirección.",
  },
  {
    title: "Usuarios y acceso",
    text: "Crea usuarios y gestiona el acceso al sistema de forma segura.",
  },
  {
    title: "Reportes",
    text: "Visualiza el estado del negocio: ventas, productos con stock bajo y movimientos de inventario.",
  },
];

export const howItWorks = [
  { step: 1, title: "Registra tus productos", text: "Código, precio, costo y stock mínimo de cada producto." },
  { step: 2, title: "Controla el inventario", text: "Registra entradas, salidas y ajustes; recibe alertas de stock bajo." },
  { step: 3, title: "Vende y descuenta", text: "Cada venta reduce el stock automáticamente y queda registrada." },
  { step: 4, title: "Factura y cierra", text: "Genera la factura con impuestos y método de pago en un clic." },
];

export const plans = [
  {
    title: "Gratis",
    price: "GRATIS",
    badge: "Para empezar",
    description: "Ideal para probar StockTech con límites muy bajos.",
    features: ["Hasta 20 productos", "Hasta 5 facturas al mes", "Stock básico", "Alertas de bajo stock"],
    cta: "Comenzar gratis",
  },
  {
    title: "Pro",
    price: "$29",
    badge: "Mensual",
    description: "Para negocios que venden todos los días.",
    features: ["Productos ilimitados", "Facturas ilimitadas", "Reportes básicos", "Exportar datos"],
    cta: "Suscribirse",
  },
  {
    title: "Enterprise",
    price: "$99",
    badge: "Mensual",
    description: "Para operaciones con varias sucursales.",
    features: ["Todo en Pro", "Múltiples sucursales", "API acceso", "Soporte prioritario", "Capacitación"],
    cta: "Contactar ventas",
  },
];

export const techStack = [
  { name: "Spring Boot", text: "API REST y lógica de negocio." },
  { name: "PostgreSQL", text: "Datos de productos, clientes, ventas y facturas." },
  { name: "Angular", text: "Interfaz moderna y responsiva." },
  { name: "JWT", text: "Autenticación segura basada en tokens." },
];

export const team = [
  { name: "Juan Sebastián Cardona Morales", role: "Desarrollador Frontend", image: "/src/assets/images/logo-st.png" },
  { name: "Luis Alonso Cely Arias", role: "Desarrollador Backend", image: "/src/assets/images/logo-st.png" },
];

export const footer = {
  legal: "© 2026 StockTech. Todos los derechos reservados.",
  product: ["Funcionalidades", "Planes", "Equipo"],
  project: ["Contacto"],
  contact: ["correo@stocktech.com", "StockTech"],
  legalPages: [
    { label: "Política de Tratamiento de Datos", href: "/politica-tratamiento-datos" },
    { label: "Política de Seguridad", href: "/politica-seguridad" },
    { label: "Aviso Legal y Privacidad", href: "/legal" },
    { label: "Política de Cookies", href: "/politica-cookies" },
  ],
};

export const cta = {
  title: "Empieza a usar StockTech",
  text: "Accede con tu cuenta para registrar productos, controlar el stock y emitir facturas.",
  button: "Iniciar sesión",
};

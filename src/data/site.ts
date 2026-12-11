export const site = {
  name: "StockTech",
  title: "StockTech — Sistema de gestión de inventario y ventas",
  description:
    "StockTech centraliza inventario, ventas, clientes y facturación para ferreterías. Controla el stock en tiempo real y factura en segundos.",
  url: import.meta.env.PUBLIC_APP_URL ?? "http://localhost:4200/login",
  appUrl: import.meta.env.PUBLIC_APP_URL ?? "http://localhost:4200/login",
};

export const nav = [
  { href: "#", label: "Inicio" },
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#capturas", label: "Capturas" },
  { href: "#roles", label: "Roles" },
  { href: "#equipo", label: "Equipo" },
  { href: "#contacto", label: "Contacto" },
];

export const stats = [
  { label: "Inventario en tiempo real", text: "Stock actualizado con cada entrada, salida o ajuste." },
  { label: "Alertas de stock bajo", text: "Avisos cuando un producto baja del mínimo." },
  { label: "Facturación en segundos", text: "Facturas con numeración consecutiva e impuestos." },
  { label: "Acceso por roles", text: "Admin, Vendedor y Gerente, cada uno con su alcance." },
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
    title: "Usuarios y roles",
    text: "Crea usuarios con roles Admin, Vendedor y Gerente. Cada uno ve solo lo que necesita.",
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

export const roles = [
  {
    name: "Administrador (ADMIN)",
    text: "Control total: usuarios, inventario, ventas, facturación y configuración.",
  },
  {
    name: "Vendedor (VENDEDOR)",
    text: "Registra ventas y consulta productos y clientes para atender el mostrador.",
  },
  {
    name: "Gerente (GERENTE)",
    text: "Supervisa el negocio: reportes, inventario y desempeño de ventas.",
  },
];

export const techStack = [
  { name: "Spring Boot", text: "API REST y lógica de negocio." },
  { name: "PostgreSQL", text: "Datos de productos, clientes, ventas y facturas." },
  { name: "Angular", text: "Interfaz moderna y responsiva." },
  { name: "JWT", text: "Autenticación segura basada en tokens." },
];

export const team = [
  { name: "Sebastián Morales Cardona", role: "Desarrollo" },
  { name: "Luis Alonso Cely Arias", role: "Desarrollo" },
];

export const footer = {
  legal: "© 2026 StockTech. Todos los derechos reservados.",
  product: ["Funcionalidades", "Cómo funciona", "Capturas", "Roles"],
  project: ["Equipo", "Tecnología", "Contacto"],
  contact: ["correo@stocktech.com", "Ferretería La Bendición de Dios"],
};

export const cta = {
  title: "¿Listo para ordenar tu inventario?",
  text: "Accede a StockTech y empieza a controlar tu negocio hoy mismo.",
  button: "Iniciar sesión",
};

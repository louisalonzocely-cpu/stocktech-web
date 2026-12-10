# Plan de desarrollo — Homepage StockTech (Astro)

> Landing pública del sistema StockTech. La aplicación autenticada permanece en Angular (`stocktech-frontend`); esta landing la presenta y enlaza al login.

## 1. Contexto

- Proyecto: sistema de inventario y ventas para **Ferretería La Bendición de Dios**.
- ADSO · Ficha 3230489 · Equipo: Sebastián Morales, Luis Cely.
- App autenticada: Angular 17 (`stocktech-frontend`), login en `/login`.
- Branding heredado: azul `#2563eb`, fuente **Michroma** (títulos), logo en `stocktech-frontend/src/assets/`, dark mode con clave `stocktech_theme`.

## 2. Decisiones

| Decisión | Valor |
|---|---|
| Tipo | Landing pública (marketing) |
| Framework | Astro 5 (output estático) |
| Estilos | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Ubicación | Nuevo folder `stocktech-web/` (hermano de backend/frontend) |
| Deploy | Netlify (`site` en config, sin `base`) |
| Dark mode | Sí, persistente |
| Capturas | Sí, del prototipo real |
| Idioma | Español |

## 3. Stack

- Astro 5 (estático)
- Tailwind CSS 4 vía `@tailwindcss/vite`
- `@astrojs/sitemap`
- `@astrojs/check` + TypeScript
- Sharp (`astro:assets`) para optimización de imágenes

Branding: azul primario `#2563eb` (escala 50–900 como en Angular), Michroma para títulos + Inter para cuerpo.

## 4. Configuración clave

- `astro.config.mjs`
  - `site: 'https://<proyecto>.netlify.app'` (placeholder a confirmar)
  - integraciones: `sitemap`, vite(`@tailwindcss/vite`)
  - sin `base` (Netlify sirve en raíz)
- Variables de entorno
  - `PUBLIC_APP_URL` → default `http://localhost:4200/login`
  - usada por todos los CTA "Iniciar sesión"
  - incluir `.env.example`
- `netlify.toml`
  - `command = "npm run build"`
  - `publish = "dist"`
  - redirect 404 → `/404.html`
- Tema
  - script anti-flash en `<head>` leyendo `localStorage['stocktech_theme']` (misma clave que Angular)
  - `ThemeToggle` persistente

## 5. Estructura de archivos

```
stocktech-web/
├─ astro.config.mjs
├─ netlify.toml
├─ package.json
├─ tsconfig.json
├─ .env.example
├─ README.md
├─ public/
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ images/            # logo, hero, capturas
└─ src/
   ├─ layouts/
   │  └─ BaseLayout.astro
   ├─ components/
   │  ├─ Navbar.astro
   │  ├─ Hero.astro
   │  ├─ Stats.astro
   │  ├─ Features.astro
   │  ├─ HowItWorks.astro
   │  ├─ Showcase.astro
   │  ├─ Roles.astro
   │  ├─ TechStack.astro
   │  ├─ Team.astro
   │  ├─ CTA.astro
   │  ├─ Footer.astro
   │  ├─ ThemeToggle.astro
   │  └─ ui/
   │     ├─ Button.astro
   │     ├─ Section.astro
   │     ├─ Card.astro
   │     └─ Badge.astro
   ├─ data/
   │  └─ site.ts        # navegación, features, equipo, URLs
   ├─ styles/
   │  └─ global.css     # Tailwind + tokens + fuentes
   └─ pages/
      ├─ index.astro
      └─ 404.astro
```

## 6. Contenido (copy) por sección

### 6.1 Navbar
- Logo + nombre **StockTech**
- Enlaces: `Inicio` · `Funcionalidades` · `Cómo funciona` · `Capturas` · `Roles` · `Equipo` · `Contacto`
- Botón: **Iniciar sesión**
- Toggle de tema (claro/oscuro)
- Menú móvil (hamburguesa)

### 6.2 Hero
- Eyebrow: `Inventario y ventas para ferreterías`
- H1: **Gestiona tu ferretería sin perder ni una pieza**
- Subtítulo: `StockTech centraliza productos, clientes, ventas y facturación en un solo sistema. Controla el stock en tiempo real, recibe alertas de inventario bajo y factura en segundos.`
- CTA primario: **Iniciar sesión**
- CTA secundario: **Conocer funcionalidades**
- Microcopy: `Hecho para Ferretería La Bendición de Dios`
- Imagen: logo + captura del panel (mockup)

### 6.3 Franja de valor / Stats
- `Inventario en tiempo real` — Stock actualizado con cada entrada, salida o ajuste.
- `Alertas de stock bajo` — Avisos cuando un producto baja del mínimo.
- `Facturación en segundos` — Facturas con numeración consecutiva e impuestos.
- `Acceso por roles` — Admin, Vendedor y Gerente, cada uno con su alcance.

### 6.4 Funcionalidades (6 tarjetas)
1. **Inventario y productos** — `Registra productos con código, categoría, costo, precio y proveedor. Consulta el stock actual y recibe alertas cuando baja del mínimo.`
2. **Ventas** — `Genera ventas en segundos, aplica descuentos e impuestos y descuenta el inventario automáticamente.`
3. **Facturación** — `Emite facturas con numeración consecutiva, método de pago y datos del cliente.`
4. **Clientes** — `Administra clientes con tipo y número de documento, contacto y dirección.`
5. **Usuarios y roles** — `Crea usuarios con roles Admin, Vendedor y Gerente. Cada uno ve solo lo que necesita.`
6. **Reportes** — `Visualiza el estado del negocio: ventas, productos con stock bajo y movimientos de inventario.`

### 6.5 Cómo funciona (4 pasos)
1. **Registra tus productos** — `Código, precio, costo y stock mínimo de cada producto.`
2. **Controla el inventario** — `Registra entradas, salidas y ajustes; recibe alertas de stock bajo.`
3. **Vende y descuenta** — `Cada venta reduce el stock automáticamente y queda registrada.`
4. **Factura y cierra** — `Genera la factura con impuestos y método de pago en un clic.`

### 6.6 Capturas / Showcase
- Título de sección: **Así se ve StockTech**
- Subtítulo: `Una interfaz clara para el trabajo diario en el mostrador.`
- Capturas con pie:
  - `Inicio de sesión`
  - `Panel principal`
  - `Inventario y productos`
  - `Punto de venta y facturación`

### 6.7 Roles
- **Administrador (ADMIN)** — `Control total: usuarios, inventario, ventas, facturación y configuración.`
- **Vendedor (VENDEDOR)** — `Registra ventas y consulta productos y clientes para atender el mostrador.`
- **Gerente (GERENTE)** — `Supervisa el negocio: reportes, inventario y desempeño de ventas.`

### 6.8 Stack técnico
- **Spring Boot** — `API REST y lógica de negocio.`
- **PostgreSQL** — `Datos de productos, clientes, ventas y facturas.`
- **Angular** — `Interfaz moderna y responsiva.`
- **JWT** — `Autenticación segura basada en tokens.`

### 6.9 Equipo / proyecto
- Título: **Hecho por estudiantes, para un negocio real**
- Texto: `Proyecto formativo ADSO de la mano de Ferretería La Bendición de Dios.`
- **Sebastián Morales Cardona** — `Desarrollo`
- **Luis Alonso Cely Arias** — `Desarrollo`
- Meta: `ADSO · Ficha 3230489`

### 6.10 CTA final
- Título: **¿Listo para ordenar tu inventario?**
- Texto: `Accede a StockTech y empieza a controlar tu negocio hoy mismo.`
- Botón: **Iniciar sesión**

### 6.11 Footer
- Columna **Producto**: Funcionalidades · Cómo funciona · Capturas · Roles
- Columna **Proyecto**: Equipo · Tecnología · Contacto
- Columna **Contacto**: correo de contacto (placeholder a definir), Ferretería La Bendición de Dios
- Línea legal: `© 2026 StockTech. Todos los derechos reservados.`

### 6.12 Página 404
- Título: **Página no encontrada**
- Texto: `La página que buscas no existe o fue movida.`
- Botón: **Volver al inicio**

## 7. SEO / Metadatos

- **Title:** `StockTech — Sistema de gestión de inventario y ventas`
- **Description:** `StockTech centraliza inventario, ventas, clientes y facturación para ferreterías. Controla el stock en tiempo real y factura en segundos.`
- **Open Graph**
  - `og:title`: `StockTech — Sistema de Gestión Integral`
  - `og:description`: `Control de inventario, ventas y facturación en un solo sistema.`
  - `og:type`: `website`
  - `og:image`: imagen OG (logo + hero)
- **Twitter:** `summary_large_image`
- **JSON-LD** (`SoftwareApplication`):
  - `name`: `StockTech`
  - `applicationCategory`: `BusinessApplication`
  - `operatingSystem`: `Web`
  - `description`: (misma description)
- `canonical`, `sitemap`, `robots.txt`

## 8. Modelo de contenido (`src/data/site.ts`)

Todo el copy vive centralizado en `src/data/site.ts` para editar sin tocar los componentes.

## 9. Fases

### Fase 1 — Scaffold y tooling
- Crear proyecto `stocktech-web` con Astro.
- Añadir Tailwind 4, `@astrojs/sitemap`, `@astrojs/check`, TypeScript.
- `astro.config.mjs`, `netlify.toml`, `.env.example`.
- `global.css`: tokens de color (escala azul `#2563eb`), fuentes (Michroma + Inter), utilidades base.
- `BaseLayout.astro`: `<head>`, SEO/meta, preconnect, script anti-flash de tema.

### Fase 2 — Design system y shell
- `ui/`: `Button`, `Section`, `Card`, `Badge`.
- `Navbar` (anclas + botón login + menú móvil) y `Footer`.
- Copy centralizado en `data/site.ts`.

### Fase 3 — Secciones
- Implementar en orden: Hero → Stats → Features → HowItWorks → Showcase → Roles → TechStack → Team → CTA.

### Fase 4 — Assets
- Copiar logo/hero a `public/images`, optimizar con `astro:assets`.
- favicon SVG.
- Seleccionar 3–4 capturas de `Diseño/Interfaces de usuario`.

### Fase 5 — Interacciones y accesibilidad
- Menú móvil, dark mode persistente, smooth-scroll.
- Scroll-reveal con IntersectionObserver.
- Foco visible, contraste, `prefers-reduced-motion`, landmarks semánticos.

### Fase 6 — SEO y performance
- title/description, Open Graph + Twitter, imagen OG.
- JSON-LD `SoftwareApplication` / `Organization`.
- `sitemap`, `robots.txt`.
- Objetivo Lighthouse Performance/SEO/A11y ≥ 95, JS mínimo.

### Fase 7 — Build, QA y deploy
- `astro check` + `astro build`.
- Pruebas responsive 360 → 1440px y dark mode.
- README con scripts.
- Preparar deploy Netlify (build `dist`).

## 10. Criterios de aceptación

- [ ] `npm run dev` levanta la landing.
- [ ] `npm run build` genera `dist/` sin errores ni warnings de `astro check`.
- [ ] Responsive de 360 a 1440px.
- [ ] Dark mode persistente (clave `stocktech_theme`).
- [ ] CTA "Iniciar sesión" apunta a `PUBLIC_APP_URL`.
- [ ] Capturas visibles con `alt` y carga diferida.
- [ ] Textos coinciden con el copy de la sección 6.
- [ ] Lighthouse Perf/SEO/A11y ≥ 95.

## 11. Comandos previstos

```bash
# scaffold (Fase 1)
npm create astro@latest stocktech-web
cd stocktech-web
npm install
npm install tailwindcss @tailwindcss/vite
npx astro add sitemap
npm install -D @astrojs/check typescript

# desarrollo / build / verificación
npm run dev
npm run build
npx astro check
```

## 12. Riesgos y notas

- Astro 5 usa Tailwind 4 (vía Vite); el Angular usa Tailwind 3. Se replican tokens, no se comparte build.
- Si el destino cambia a GitHub Pages, ajustar `site` y `base`.
- Confirmar al implementar: URL final de Netlify y nombre exacto del folder (`stocktech-web` por defecto).
- El correo de contacto del footer queda como placeholder hasta que lo definas.
- Las capturas deben seleccionarse por calidad/legibilidad.

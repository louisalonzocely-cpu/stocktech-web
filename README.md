# StockTech Web — Landing Pública

[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Yes-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node-%3E=22-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)
[![License](https://img.shields.io/badge/License-Private-ff0000?style=for-the-badge)](LICENSE)

Landing pública del sistema **StockTech**, presentado y enlazado a la aplicación autenticada en Angular (`stocktech-frontend`).

> Sistema de inventario y ventas para **Ferretería La Bendición de Dios** · ADSO · Ficha 3230489 · Equipo: Sebastián Morales, Luis Cely.

## Stack

| Tecnología | Versión |
|------------|---------|
| Astro | 5 (output estático) |
| Tailwind CSS | 4 (`@tailwindcss/vite`) |
| TypeScript | Sí (`@astrojs/check`) |
| Sitemap | `@astrojs/sitemap` |
| Optimización de imágenes | `astro:assets` (Sharp) |
| Deploy | Netlify (`dist`) |

## Estructura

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
│  └─ images/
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
   │  └─ site.ts        # copy centralizado
   ├─ styles/
   │  └─ global.css     # Tailwind + tokens + fuentes
   └─ pages/
      ├─ index.astro
      └─ 404.astro
```

## Variables de entorno

Crea un archivo `.env` a partir de `.env.example`:

```bash
cp .env.example .env
```

| Variable | Default | Descripción |
|----------|---------|-------------|
| `PUBLIC_APP_URL` | `http://localhost:4200/login` | URL del login de Angular (usada en todos los CTA) |

## Comandos

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (usa Node >= 22.23.4)
npm run dev

# Build de producción
npm run build

# Verificar tipos
npx astro check

# Previsualizar build local
npm run preview
```

> **Nota:** Astro requiere Node.js v22 o superior. Si usas nvm: `nvm use 22`.

## Dark mode

El tema se persiste en `localStorage` con la clave `stocktech_theme` (misma que la aplicación Angular). El script anti-flash en `<head>` evita el parpadeo al cargar.

## SEO

- `<title>` y `<meta description>` por página.
- Open Graph y Twitter Cards.
- JSON-LD (`SoftwareApplication` / `Organization`).
- Sitemap automático vía `@astrojs/sitemap`.
- `robots.txt` en `public/`.

## Despliegue (Netlify)

Configurado en `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Redirect 404 → `/index.html`

## Criterios de aceptación

- [ ] `npm run dev` levanta la landing.
- [ ] `npm run build` genera `dist/` sin errores.
- [ ] `npx astro check` sin warnings de TypeScript.
- [ ] Responsive de 360 a 1440px.
- [ ] Dark mode persistente (clave `stocktech_theme`).
- [ ] CTA "Iniciar sesión" apunta a `PUBLIC_APP_URL`.
- [ ] Lighthouse Perf/SEO/A11y ≥ 95.

## Licencia

© 2026 StockTech. Todos los derechos reservados.

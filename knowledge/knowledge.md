---
type: current-state
updated_at: 2026-12-25
---

# webkahuaski — Knowledge

> Qué es cierto sobre este producto en este momento.

## Propósito

Portafolio personal y laboratorio interactivo de **Ingeniería de Software Full Stack** (`src/config/site.ts`, actualmente bajo `ruraykahuaski.com`), diseñado para mostrar proyectos reales en producción (plataformas E-commerce, SaaS multi-tenant, logística/facturación, sitios internacionales y sistemas financieros) y permitir rebranding rápido de dominio/marca desde un único archivo.

## Arquitectura general

- **Framework:** Astro 7 (`output: "static"`), compilación estática + sitemap automático (`@astrojs/sitemap`).
- **UI interactiva:** React 19 (`@astrojs/react`) con 4 islas interactivas en Demo Lab (`EcommerceCheckoutDemo`, `InvoiceShippingDemo`, `CreditScoreDemo`, `MiniDashboard`) y `ContactForm`, todas alineadas a la paleta oficial (`WI-002`) y moneda USD (`$`).
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`) con tokens semánticos oficiales en `src/styles/tailwind.css` (`crimson`, `onyx`, `gold`, `ivory`, `charcoal`).
- **Configuración modular y visuales:** `src/config/site.ts` (identidad de marca, dominio, SEO/GEO, verificación Search Console/Bing, contacto, redes), `src/data/projects.ts` (catálogo tipado de proyectos reales desplegados en Vercel), `src/data/faq.ts` (FAQ sincronizado con JSON-LD `FAQPage`), gráficos vectoriales por proyecto en `public/projects/*.svg` y favicon SVG de alto contraste en `public/favicon.svg`.
- **SEO & GEO:** `public/robots.txt`, `public/llms.txt`, `public/og-image.svg`, `@astrojs/sitemap` y JSON-LD `@graph` (`Person`, `ProfessionalService`, `WebSite`, `ItemList`, `FAQPage`) en `src/layouts/Layout.astro`.

## Dominios clave

- `marketing-site`: Landing principal (`src/pages/index.astro`, `src/components/sections/`).
- `portfolio`: Proyectos reales en producción (**MerkEc** cliente + admin multi-tenant + backend, **TranquiEnvíos**, **AOME Electric LLC**, **Radio Mushuk Kawsay**, **Fintech Scoring**).
- `demos`: Laboratorio interactivo (`src/pages/demos/index.astro`, `src/components/react/`).

## Restricciones activas

- Generación 100% estática (`astro build` → `dist/`).
- Tipado estricto TypeScript (`astro/tsconfigs/strict`).
- Mantener 0 vulnerabilidades en `npm audit` y `npm` como único gestor de paquetes (`package-lock.json`).
- Flujo combinado **Kaddo + Spec Kit**: Kaddo mantiene el conocimiento vivo (`knowledge/` y `.kaddo/context-pack.md`) y Spec Kit (`.specify/`, `specs/`) gobierna la especificación por feature.

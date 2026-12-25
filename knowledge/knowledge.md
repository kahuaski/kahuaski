---
type: current-state
updated_at: 2026-12-25
---

# webkahuaski — Knowledge

> Qué es cierto sobre este producto en este momento.

## Propósito

Landing page y laboratorio interactivo de estudio boutique Full Stack (`src/config/site.ts`, actualmente bajo `ruraykahuaski.com`), diseñado para vender desarrollo de software a medida (plataformas E-commerce, SaaS multi-tenant, sistemas financieros y sitios corporativos) y permitir rebranding rápido de dominio/marca desde un único archivo.

## Arquitectura general

- **Framework:** Astro 7 (`output: "static"`), compilación estática + sitemap automático (`@astrojs/sitemap`).
- **UI interactiva:** React 19 (`@astrojs/react`) con 4 islas interactivas en Demo Lab (`EcommerceCheckoutDemo`, `InvoiceShippingDemo`, `CreditScoreDemo`, `MiniDashboard`) y `ContactForm`.
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`).
- **Configuración modular:** `src/config/site.ts` (identidad de marca, dominio, SEO, contacto, redes) y `src/data/projects.ts` (catálogo tipado de proyectos reales desplegados en Vercel).

## Dominios clave

- `marketing-site`: Landing principal (`src/pages/index.astro`, `src/components/sections/`).
- `portfolio`: Proyectos reales en producción (**MarkEc** cliente + admin multi-tenant + backend, **TranquiEnvíos**, **AOME Electric LLC**, **Radio Mushuk Kawsay**, **Fintech Scoring**).
- `demos`: Laboratorio interactivo (`src/pages/demos/index.astro`, `src/components/react/`).

## Restricciones activas

- Generación 100% estática (`astro build` → `dist/`).
- Tipado estricto TypeScript (`astro/tsconfigs/strict`).
- Mantener 0 vulnerabilidades en `npm audit` y `npm` como único gestor de paquetes (`package-lock.json`).
- Flujo combinado **Kaddo + Spec Kit**: Kaddo mantiene el conocimiento vivo (`knowledge/` y `.kaddo/context-pack.md`) y Spec Kit (`.specify/`, `specs/`) gobierna la especificación por feature.

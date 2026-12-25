---
type: current-state
updated_at: 2026-12-25
---

# webkahuaski — Knowledge

> Qué es cierto sobre este producto en este momento.

## Propósito

Sitio web y portafolio de Ruray Kahuaski (`https://ruraykahuaski.com`), con secciones de presentación, servicios, tecnologías, portafolio, formulario de contacto y laboratorio de demos interactivas.

## Arquitectura general

- **Framework:** Astro 7 (salida estática `output: "static"`).
- **UI interactiva:** React 19 integrado mediante `@astrojs/react` para componentes cliente (`ContactForm`, `CreditScoreDemo`, `MiniDashboard`).
- **Estilos:** Tailwind CSS v4 integrado con `@tailwindcss/vite`.
- **SEO:** Generación automática de sitemap con `@astrojs/sitemap`.

## Dominios clave

- `marketing-site`: Landing principal (`src/pages/index.astro`, `src/components/sections/`).
- `demos`: Laboratorio de demos interactivas (`src/pages/demos/index.astro`, `src/components/react/`).

## Restricciones activas

- Generación 100% estática (`astro build` → `dist/`).
- Tipado estricto TypeScript (`astro/tsconfigs/strict`).
- Mantener 0 vulnerabilidades en `npm audit`.
- Flujo combinado **Kaddo + Spec Kit**: Kaddo mantiene el conocimiento vivo del proyecto (`knowledge/` y `.kaddo/context-pack.md`) y Spec Kit (`.specify/`) gestiona la especificación y ejecución táctica por feature.

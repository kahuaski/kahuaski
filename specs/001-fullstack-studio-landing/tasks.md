# Tasks: Landing de Estudio Full Stack, Portafolio Vercel y Demo Lab

- **Plan:** `specs/001-fullstack-studio-landing/plan.md`
- **Kaddo Work Item:** `WI-001` (`done`)

## Fase 1: Preparación (Readiness Gate)
- [x] T001 Resolver preguntas abiertas Q1–Q3 con el usuario, confirmar MarkEc (Storefront + Admin + Backend) y activar `WI-001`.

## Fase 2: Identidad modular y posicionamiento
- [x] T002 Crear `src/config/site.ts` y conectar `astro.config.mjs`, `Layout.astro`, `NavBar.astro`, `Footer.astro` y `ContactSection.astro`.
- [x] T003 Actualizar `HeroSection.astro` y `ServiceCards.astro` con posicionamiento *Estudio Boutique Full Stack* y trato directo con el fundador.

## Fase 3: Stack real y Portafolio de proyectos Vercel
- [x] T004 Actualizar `Technologies.astro` con Next.js, Vercel y el stack Backend/Data confirmado.
- [x] T005 Crear `src/data/projects.ts` y actualizar `Portfolio.astro` con proyectos reales desplegados en Vercel, resultados medibles y enlaces en vivo.

## Fase 4: Demo Lab interactivo
- [x] T006 Implementar `src/components/react/InvoiceShippingDemo.tsx`.
- [x] T007 Implementar `src/components/react/EcommerceCheckoutDemo.tsx`.
- [x] T008 Integrar los nuevos demos en `DemoLab.astro` y `src/pages/demos/index.astro`.

## Fase 5: Validación y cierre Kaddo
- [x] T009 Ejecutar `npm run build` y `npm audit` verificando 0 errores y 0 vulnerabilidades.
- [x] T010 Actualizar `knowledge/knowledge.md`, `roadmap.md` y cerrar `WI-001` como `done`.
- [x] T011 Regenerar `kaddo context` y publicar en rama `dev` para preview en Vercel.

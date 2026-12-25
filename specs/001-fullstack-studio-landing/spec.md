# Feature Specification: Landing de Estudio Full Stack, Portafolio Vercel y Demo Lab

- **Kaddo Work Item:** `WI-001` (`knowledge/delivery/work-items/WI-001.md`)
- **Estado:** Approved (en ejecución)
- **Fecha:** 2026-12-25

## Contexto Kaddo consultado

- [x] `.kaddo/context-pack.md`
- [x] `knowledge/knowledge.md`
- [x] `knowledge/delivery/roadmap.md`
- [x] `.specify/memory/constitution.md`

## Objetivo y Problema

El sitio actual promociona servicios de desarrollo pero:
1. Acopla el dominio `ruraykahuaski.com` en varios archivos, frenando el futuro rebranding a una marca más profesional de empresa de desarrollo.
2. Omite tecnologías clave que ya se usan en producción real (**Next.js** en 5/8 proyectos de Vercel y **Vercel** como plataforma cloud).
3. Muestra casos de portafolio genéricos sin enlaces a los proyectos reales desplegados en Vercel.
4. El Demo Lab solo cubre Fintech y no refleja la capacidad Full Stack en **E-commerce** ni en **SaaS Multi-tenant / Facturación & Logística**.

## Historias de Usuario y Criterios de Aceptación

### Historia 1 — Marca modular lista para rebranding (Prioridad: P1)
- **Dado** que el fundador cambiará el dominio y nombre comercial este año,
- **Cuando** edite un único archivo de configuración `src/config/site.ts`,
- **Entonces** toda la landing (`astro.config.mjs`, metadatos SEO, `NavBar`, `Footer`, `HeroSection` y datos de contacto) reflejará la nueva marca sin tocar componentes individuales.

### Historia 2 — Stack Full Stack real y creíble (Prioridad: P1)
- **Dado** un cliente técnico o gerente evaluando capacidades,
- **Cuando** revise la sección `#tecnologias`,
- **Entonces** verá el stack real completo organizado por Frontend (Next.js, Astro, React, TypeScript, Tailwind CSS), Backend (Java/Spring, Node.js, Python, JasperReports), Data & Cloud (PostgreSQL, MongoDB, Oracle, Vercel, Cloud Run/GCP) y Mobile & DevOps (React Native, Flutter, Docker, Git/CI-CD).

### Historia 3 — Portafolio con proyectos reales de Vercel (Prioridad: P1)
- **Dado** un prospecto que busca evidencia real de entregas,
- **Cuando** recorra `#portafolio`,
- **Entonces** verá proyectos reales desplegados (**MarkEc** — Storefront cliente + Panel Admin multi-tenant + Backend, **TranquiEnvíos**, **AOME Electric LLC**, **Radio Mushuk Kawsay** y casos Fintech) con problema, solución, stack real y enlaces directos en vivo.

### Historia 4 — Demo Lab interactivo Full Stack (Prioridad: P2)
- **Dado** un cliente que quiere probar la calidad del software antes de cotizar,
- **Cuando** entre a `#demos` o `/demos`,
- **Entonces** podrá interactuar con demos funcionales en React: Score Crediticio, Mini Dashboard Financiero, **Simulador de Facturación / Envíos** (estilo *TranquiEnvíos* / *Virtual Front*) y **Mini Storefront E-commerce** (estilo *E-commerce CIEM*).

## Requisitos Funcionales

- **FR-001:** Exportar objeto tipado `siteConfig` en `src/config/site.ts`.
- **FR-002:** Mantener salida 100% estática en Astro 7 (`output: "static"`).
- **FR-003:** Hidratar islas React con `client:visible` en `/` y `client:load` en `/demos` para mantener tiempos de carga bajos.
- **FR-004:** Abrir enlaces a proyectos externos en nueva pestaña con `target="_blank" rel="noopener noreferrer"`.

## Fuera de Alcance

- Compra/configuración DNS de nuevo dominio.
- Backend de envío de correos o base de datos en producción para la landing.

## Preguntas Abiertas / Supuestos

- [ ] **Q1:** ¿Qué nombre temporal dejamos en `site.ts` hoy (`Ruray Kahuaski` u otro nombre provisional)?
- [ ] **Q2:** ¿Qué lista exacta de proyectos de Vercel mostramos públicamente en el portafolio?
- [ ] **Q3:** ¿Confirmamos los 2 nuevos demos interactivos (Facturación/Envíos + Mini E-commerce) y el stack de Backend?

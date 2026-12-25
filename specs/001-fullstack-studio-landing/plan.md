# Technical Plan: Landing de Estudio Full Stack, Portafolio Vercel y Demo Lab

- **Spec:** `specs/001-fullstack-studio-landing/spec.md`
- **Kaddo Work Item:** `WI-001` (`knowledge/delivery/work-items/WI-001.md`)

## Verificación de Constitución

- [x] Respeta salida estática de Astro 7 (`output: "static"`)
- [x] Usa React 19 solo en islas interactivas (`src/components/react/`)
- [x] Cumple TypeScript strict (`astro/tsconfigs/strict`) y estilos con Tailwind CSS v4
- [x] Alineado con `knowledge/` y `.specify/memory/constitution.md`

## Diseño Técnico

### 1. Configuración modular de marca
- Crear `src/config/site.ts` con:
  - `brand`: `name`, `shortName`, `tagline`, `founderRole`, `domain`, `url`.
  - `contact`: `email`, `whatsapp`, `location`.
  - `seo`: `title`, `description`, `ogImage`.
- Importar `siteConfig` en `astro.config.mjs`, `src/layouts/Layout.astro`, `src/shared/NavBar.astro`, `src/components/sections/Footer.astro` y `src/components/sections/HeroSection.astro`.

### 2. Stack Tecnológico real (`src/components/sections/Technologies.astro`)
- Actualizar los 4 bloques de tecnología incorporando **Next.js** en Frontend y **Vercel** en Data & Cloud, además de cualquier ajuste confirmado de Backend/Datos.

### 3. Portafolio con proyectos reales (`src/components/sections/Portfolio.astro`)
- Definir arreglo tipado de proyectos reales (o moverlo a `src/data/projects.ts` para facilitar mantenimiento).
- Cada proyecto incluye: `category`, `title`, `client`, `problem`, `solution`, `results`, `techs`, `liveUrl` (opcional) y `demoAnchor` (opcional si tiene demo interactivo).

### 4. Demo Lab ampliado (`src/components/react/`, `DemoLab.astro`, `src/pages/demos/index.astro`)
- Mantener `CreditScoreDemo.tsx` y `MiniDashboard.tsx`.
- Crear:
  - `src/components/react/InvoiceShippingDemo.tsx`: simulador interactivo de orden/envío + cálculo de tarifa + generación de nota/factura en tiempo real (inspirado en *TranquiEnvíos* y *Virtual Front*).
  - `src/components/react/EcommerceCheckoutDemo.tsx`: mini catálogo con filtros, carrito reactivo, cálculo de impuestos/descuento y resumen de orden (inspirado en *E-commerce CIEM*).
- Exponer selector/tabs o grid ordenado en `DemoLab.astro` y `src/pages/demos/index.astro`.

## Estrategia de Verificación

1. `npm run build` sin errores de Astro, Vite ni TypeScript.
2. `npm audit` en 0 vulnerabilidades.
3. Revisión visual e interactiva en navegador (`npm run dev`) para `/` y `/demos`.
4. `kaddo guard` y actualización de `knowledge/knowledge.md` + `kaddo context` al cerrar `WI-001`.

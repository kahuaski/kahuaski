# Feature Specification: Paleta Oficial y Refinamiento UX/UI

- **Kaddo Work Item:** `WI-002` (`knowledge/delivery/work-items/WI-002.md`)
- **Estado:** Completed
- **Fecha:** 2026-12-25

## Tokens Oficiales de Color

| Nombre | Hex | Uso UX/UI |
| --- | --- | --- |
| Rojo Escarlata (`crimson`) | `#C82323` | CTAs primarios, etiquetas clave y acentos de acción |
| Negro Ónix (`onyx`) | `#121212` | Fondo principal de secciones oscuras y tipografía fuerte en secciones claras |
| Oro Cálido (`gold`) | `#D4AF37` | Destacados de prestigio, badges premium, detalles sutiles (5–10%) |
| Blanco Marfil (`ivory`) | `#F7F5F0` | Fondo de secciones claras (Portafolio y Stack) y texto principal sobre Ónix |
| Gris Carbón (`charcoal`) | `#333333` | Bordes, tarjetas elevadas, textos secundarios en claro y separadores |
| Rojo Claro accesible (`crimson-light`) | `#F26B6B` | Indicadores de texto/alertas sobre Ónix (>5.5:1 WCAG AA) |
| Oro Oscuro accesible (`gold-dark`) | `#785E12` | Iconos y acentos cálidos sobre Blanco Marfil (>5.5:1 WCAG AA) |

## Tipografía y Criterios UX/UI clave

- **Tipografía:** `Space Grotesk` (titulares), `Inter` (UI/cuerpo) y `JetBrains Mono` (cifras, métricas y etiquetas técnicas).
- **Orden de secciones:** `Hero (oscuro) → Portafolio (Ivory) → Demo Lab (oscuro) → Servicios (oscuro) → Stack (Ivory) → Contacto (oscuro)` para mostrar prueba de producción inmediata y evitar fatiga oscura.
- Reservar Rojo Escarlata (`#C82323`) para botones primarios y badges sólidos; usar `gold-light` (`#E6C766`) para énfasis en titulares sobre fondo oscuro.
- Mantener `:focus-visible` global en Oro Cálido y respetar `prefers-reduced-motion: reduce`.

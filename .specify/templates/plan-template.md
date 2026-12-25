# Technical Plan: [Nombre de la Feature]

- **Spec:** `specs/<feature>/spec.md`
- **Kaddo Work Item:** `WI-XXX`

## Verificación de Constitución

- [ ] Respeta salida estática de Astro 7
- [ ] Usa React 19 solo donde se requiere interactividad cliente
- [ ] Cumple TypeScript strict y estilos con Tailwind CSS v4
- [ ] Alineado con `knowledge/` (sin contradecir ADRs existentes)

## Diseño Técnico

### Rutas y Componentes Afectados
- `src/...`

### Decisiones Arquitectónicas (ADRs)
- _Indicar si requiere crear un ADR en `knowledge/tech/`._

## Estrategia de Verificación

1. `npm run build` sin errores.
2. Revisión visual/funcional de las páginas o islas modificadas.
3. `kaddo guard` sin drift sin resolver.

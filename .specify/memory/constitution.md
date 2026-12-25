# Constitución del Proyecto — webkahuaski

Esta constitución define los principios no negociables para el desarrollo guiado por especificaciones (**Spec Kit**) integrado con la base de conocimiento de **Kaddo**.

## 1. Fuente de Verdad (Kaddo ↔ Spec Kit)

- **Kaddo (`knowledge/` y `.kaddo/context-pack.md`)** es la fuente de verdad persistente del negocio, producto, arquitectura y decisiones (ADRs).
- **Spec Kit (`.specify/` y `specs/`)** gobierna el ciclo táctico de cada feature (`constitution` → `specify` → `clarify` → `plan` → `tasks` → `implement`).
- Antes de ejecutar `/speckit.specify` o `/speckit.plan`, todo agente DEBE leer `.kaddo/context-pack.md` y el Work Item activo en `knowledge/delivery/work-items/`.
- Nunca se debe editar manualmente `.kaddo/`; siempre regenerar con `kaddo context`.

## 2. Principios Técnicos

- **Stack oficial:** Astro 7 (salida estática `output: "static"`), React 19 (`@astrojs/react`), Tailwind CSS v4 (`@tailwindcss/vite`) y `@astrojs/sitemap`.
- **TypeScript estricto:** Respetar `astro/tsconfigs/strict` sin introducir `any` innecesarios.
- **Islas mínimas:** Usar componentes `.astro` por defecto y reservar React (`.tsx`) únicamente para interactividad real en el cliente (`client:load`, `client:visible`, `client:idle`).
- **Seguridad y dependencias:** Mantener `npm audit` en 0 vulnerabilidades y un único lockfile consistente.

## 3. Reglas de Entrega y Validación

- Ninguna feature se considera terminada sin pasar `npm run build` sin errores.
- Al finalizar `/speckit.implement`, ejecutar `kaddo guard` para detectar drift entre el código y `knowledge/`, y actualizar el conocimiento con `kaddo learn` + `kaddo context` si cambió el alcance o la arquitectura.
- No hacer commits ni despliegues sin confirmación explícita del usuario.

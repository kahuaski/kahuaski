---
type: guide
domain: delivery
updated_at: 2026-12-25
---

# Integración Kaddo + Spec Kit

Este repositorio combina **Kaddo** (Knowledge-Driven Development) con **GitHub Spec Kit** (Spec-Driven Development).

## División de responsabilidades

| Capa | Herramienta | Ubicación | Propósito |
| --- | --- | --- | --- |
| Conocimiento persistente | Kaddo | `knowledge/`, `.kaddo/` | Estado del producto, arquitectura, ADRs, roadmap, Work Items y detección de drift |
| Especificación táctica | Spec Kit | `.specify/`, `specs/` | Constitución, especificación por feature, plan técnico, tareas e implementación paso a paso |
| Guía de agentes | Kaddo Adapter | `AGENTS.md` | Instrucciones generadas para agentes de IA |

## Flujo recomendado por feature

1. **Preparar contexto (Kaddo):**
   ```bash
   kaddo create feature
   kaddo context
   ```
2. **Especificar y planificar (Spec Kit):**
   - Leer `.kaddo/context-pack.md` y `.specify/memory/constitution.md`.
   - Ejecutar el ciclo Spec Kit (`/speckit.specify` → `/speckit.clarify` → `/speckit.plan` → `/speckit.tasks`) usando las plantillas de `.specify/templates/` y enlazando el `WI-XXX` de Kaddo.
3. **Implementar y validar:**
   - Ejecutar `/speckit.implement`.
   - Validar con `npm run build` y `npm audit`.
4. **Sincronizar conocimiento (Kaddo):**
   ```bash
   kaddo guard
   kaddo learn <WI-ID>
   kaddo context
   ```

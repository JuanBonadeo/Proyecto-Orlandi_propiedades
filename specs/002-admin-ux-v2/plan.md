# Implementation Plan: Panel de administración v2 — UX/UI

**Branch**: `002-admin-ux-v2` | **Date**: 2026-06-25 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-admin-ux-v2/spec.md`

## Summary

Rediseñar la **capa de presentación** del panel (entregado en 001) para que sea más
simple de operar, sin tocar datos, servicio, autenticación ni el contrato con el sitio
público. Cuatro frentes:

1. **Listado más claro (US1)**: tabla pulida; acciones por fila con iconos de MUI +
   tooltips; control de estado disponible/vendida de un toque con actualización
   optimista (instantánea).
2. **Formulario con vista previa en vivo (US2)**: layout de dos columnas — formulario a
   la izquierda, tarjeta de previsualización a la derecha que se actualiza mientras se
   escribe y se ordenan las fotos.
3. **Resumen de inventario (US3)**: tira de tarjetas con total / disponibles / vendidas /
   destacadas, calculadas en el cliente y reactivas a los cambios.
4. **Progreso de subida (US4)** + **pulido transversal**: indicador "subiendo X de Y",
   iconos consistentes (se eliminan los emojis), microinteracciones y mejor estilo.

## Technical Context

**Language/Version**: JavaScript ES2022, React 18.2

**Primary Dependencies**: ya presentes — `@mui/icons-material` + `@mui/material`
(iconos y, si hace falta, Tooltip), `framer-motion` (microinteracciones), `sweetalert2`
(confirmaciones/toasts), `firebase` (sin cambios de uso). **Sin dependencias nuevas.**

**Storage**: sin cambios. Se reutiliza `propiedadesService` sobre Firestore y el esquema
`img1…img10`.

**Testing**: validación manual vía `quickstart.md` (el proyecto no tiene suite).

**Target Platform**: Web SPA, desktop y mobile.

**Project Type**: SPA frontend-only.

**Performance Goals**: cambios de estado percibidos como instantáneos (actualización
optimista); vista previa actualizada sin lag perceptible al tipear.

**Constraints**: no romper el sitio público ni el contrato de datos; sin dependencias
nuevas; reutilizar auth/servicio/modelo de v1.

**Scale/Scope**: mismas ~cientos de propiedades; se tocan ~6 archivos de UI + CSS.

## Constitution Check

*GATE: debe pasar antes de Phase 0. Re-evaluado tras Phase 1.*

| Principio | ¿Cumple? | Cómo |
|-----------|----------|------|
| I. Simplicidad operativa | ✅ | Es el objetivo central: menos clics, iconos claros con tooltip, estado de un toque, ver el resultado en vivo, resumen al entrar. |
| II. Seguridad por defecto | ✅ | No se toca auth ni reglas; sigue todo detrás del login y de las reglas de Firestore. |
| III. No romper el sitio público | ✅ | Solo cambia presentación del panel; el esquema de datos y `img1…img10` quedan igual. La preview lee los mismos datos, no los altera. |
| IV. Reutilizar el stack (YAGNI) | ✅ | Cero dependencias nuevas; se usan MUI icons / framer-motion / SweetAlert2 ya instalados. Toggle de estado con CSS propio (sin librería extra). |
| V. Integridad del modelo | ✅ | Las escrituras siguen pasando por `propiedadesService`; la actualización optimista revierte ante error. Sin cambios de tipos. |

**Resultado**: PASS. Sin violaciones → "Complexity Tracking" vacío.

## Project Structure

### Documentation (this feature)

```text
specs/002-admin-ux-v2/
├── spec.md            # Especificación (hecha)
├── plan.md            # Este archivo
├── research.md        # Decisiones de UX/UI de la v2
├── quickstart.md      # Guía de validación de la v2
├── checklists/
│   └── requirements.md
└── tasks.md           # Generado en la fase de tasks

# data-model y contracts NO se recrean: se reutilizan los de 001-admin-panel
# (modelo de Propiedad y contrato de propiedadesService sin cambios).
```

### Source Code (repository root)

```text
src/components/Admin/
├── AdminPanel.jsx        # MOD: estado central de propiedades + actualización optimista local; monta el resumen
├── AdminStats.jsx        # NUEVO: tira de tarjetas de resumen (total/disponibles/vendidas/destacadas)
├── PropertyList.jsx      # MOD: tabla pulida; acciones con iconos MUI + tooltips; control de estado de un toque (optimista)
├── PropertyForm.jsx      # MOD: layout 2 columnas con vista previa en vivo; progreso de subida "X de Y"
├── PropertyPreview.jsx   # NUEVO: tarjeta de previsualización en vivo (refleja la info del sitio público)
├── ImageUploader.jsx     # MOD: iconos MUI en vez de emojis (◀ ▶ ★ ✕)
└── adminPanel.css        # MOD: refinamiento visual + estilos de stats, preview, toggle y layout 2 columnas
```

**Structure Decision**: se mantiene la organización de v1 (componentes en
`components/Admin/`). El estado de propiedades sube a `AdminPanel` para permitir
actualización optimista y recálculo reactivo del resumen. `propiedadesService`,
`AuthContext` y `firebaseConfig` no se tocan.

## Complexity Tracking

> Sin violaciones a la constitución. No aplica.

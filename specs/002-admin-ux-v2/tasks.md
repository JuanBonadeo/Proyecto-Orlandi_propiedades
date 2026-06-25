---
description: "Lista de tareas para la v2 de UX/UI del panel de administración"
---

# Tasks: Panel de administración v2 — UX/UI

**Input**: Documentos de diseño en `specs/002-admin-ux-v2/` (+ modelo/contratos de 001)

**Tests**: validación manual vía `quickstart.md` (sin suite automatizada).

**Organization**: tareas por historia de usuario (US1–US4) en orden de prioridad.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [x] T001 [P] Definir tokens visuales refinados (colores, sombras, radios, espaciados) al inicio de `src/components/Admin/adminPanel.css` para la v2

---

## Phase 2: Foundational (bloqueante)

**⚠️ Habilita la actualización optimista (US1) y el resumen reactivo (US3).**

- [x] T002 Refactorizar `src/components/Admin/AdminPanel.jsx`: mantener el array de propiedades como fuente única y exponer `onMutateLocal(id, cambios)` (update optimista en memoria) además de `onChanged()` (refetch para alta/edición/borrado)

**Checkpoint**: el listado y el resumen pueden derivar del mismo estado y actualizarse al instante.

---

## Phase 3: User Story 1 - Listado más claro y accionable (Priority: P1) 🎯

**Goal**: tabla pulida; acciones con iconos claros; estado de un toque e instantáneo.

**Independent Test**: las acciones se entienden por sus iconos+tooltip; el toggle de estado cambia al instante; editar/destacar/borrar siguen OK.

- [x] T003 [US1] En `src/components/Admin/PropertyList.jsx`, reemplazar los botones de texto por **iconos de MUI con tooltip** (editar, destacar/quitar destaque, borrar) manteniendo la confirmación de borrado
- [x] T004 [US1] En `src/components/Admin/PropertyList.jsx`, agregar el **control de estado disponible/vendida de un toque** con actualización optimista vía `onMutateLocal` (revertir + avisar si falla)
- [x] T005 [US1] Pulir la tabla en `src/components/Admin/adminPanel.css` (densidad, hover, foco, alineación de acciones, estilo del toggle de estado)

**Checkpoint**: US1 operativa — gestión del inventario más rápida y clara.

---

## Phase 4: User Story 2 - Formulario con vista previa en vivo (Priority: P1) 🎯

**Goal**: ver cómo queda la propiedad mientras se carga/edita.

**Independent Test**: la preview se actualiza al tipear y al ordenar fotos; en edición parte de los datos actuales; se parece a la tarjeta del sitio.

- [x] T006 [P] [US2] Crear `src/components/Admin/PropertyPreview.jsx`: tarjeta que recibe los datos del formulario (incluida la portada) y muestra portada, nombre, zona/ubicación, precio, datos por categoría y badge "Vendido"
- [x] T007 [US2] Reestructurar `src/components/Admin/PropertyForm.jsx` a **dos columnas** (formulario + `PropertyPreview`), pasando el estado en vivo del formulario a la preview (incluida la portada actual del `ImageUploader`)
- [x] T008 [US2] Estilos del layout de dos columnas y de la preview en `src/components/Admin/adminPanel.css` (preview sticky en desktop; reubicada arriba en mobile)

**Checkpoint**: US2 operativa — carga/edición con resultado en vivo.

---

## Phase 5: User Story 3 - Resumen del inventario (Priority: P2)

**Goal**: total / disponibles / vendidas / destacadas de un vistazo.

**Independent Test**: el resumen muestra números correctos y se actualiza al cambiar estados.

- [x] T009 [P] [US3] Crear `src/components/Admin/AdminStats.jsx`: tira de tarjetas con total, disponibles, vendidas y destacadas (recibe los conteos por props)
- [x] T010 [US3] Calcular los conteos desde el array en `src/components/Admin/AdminPanel.jsx` y montar `AdminStats` arriba del listado (reactivo a `onMutateLocal`)

**Checkpoint**: US3 operativa — contexto inmediato al entrar.

---

## Phase 6: User Story 4 - Progreso de subida (Priority: P3)

**Goal**: ver el avance al subir fotos.

**Independent Test**: al guardar con fotos nuevas se ve "subiendo foto X de Y…".

- [x] T011 [US4] En `src/components/Admin/PropertyForm.jsx`, mostrar el progreso "subiendo foto X de Y…" durante la subida de las fotos nuevas, antes de la confirmación de guardado

**Checkpoint**: US4 operativa.

---

## Phase 7: Polish & Cross-Cutting

- [x] T012 [P] [US1] Reemplazar los emojis (◀ ▶ ★ ✕ 📷) por iconos de MUI en `src/components/Admin/ImageUploader.jsx`
- [x] T013 Microinteracciones con framer-motion (aparición de filas/tarjetas, transición lista↔formulario) y repaso fino de estilos en `src/components/Admin/adminPanel.css`
- [x] T014 Revisar responsividad en mobile y desktop (tabla, layout de dos columnas, resumen) en `src/components/Admin/adminPanel.css`
- [ ] T015 Ejecutar `npm run build`, validar `specs/002-admin-ux-v2/quickstart.md` y confirmar no-regresión del sitio público

---

## Dependencies & Execution Order

- **Setup (T001)** → **Foundational (T002)** bloquea US1 y US3.
- **US1 (T003–T005)** depende de T002 (optimista).
- **US2 (T006–T008)** depende de `PropertyForm`/`ImageUploader` de v1; independiente de US1/US3 (T006 en paralelo).
- **US3 (T009–T010)** depende de T002 (conteos reactivos).
- **US4 (T011)** depende de `PropertyForm`.
- **Polish (T012–T015)** al final.

### Parallel Opportunities

- T001 (CSS tokens) en paralelo al inicio.
- T006 (`PropertyPreview`) y T009 (`AdminStats`) son componentes nuevos independientes → en paralelo.
- T012 (iconos en uploader) en paralelo con el resto del polish.

## Implementation Strategy

1. Setup + Foundational (T001–T002).
2. US1 (T003–T005) → validar listado.
3. US2 (T006–T008) → validar vista previa.
4. US3 (T009–T010) y US4 (T011).
5. Polish (T012–T015) + build + quickstart + no-regresión.

## Notes

- Sin dependencias nuevas; reutiliza MUI icons / framer-motion / SweetAlert2.
- No tocar `propiedadesService`, `AuthContext`, `firebaseConfig`, ni el sitio público.
- Mantener el esquema `img1…img10` (Principio III).

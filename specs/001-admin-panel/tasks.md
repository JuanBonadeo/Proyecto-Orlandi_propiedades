---
description: "Lista de tareas para el panel de administración de propiedades"
---

# Tasks: Panel de administración de propiedades

**Input**: Documentos de diseño en `specs/001-admin-panel/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No se generan tareas de tests automatizados — el proyecto no tiene suite de
tests y la validación de v1 es manual vía `quickstart.md` (decisión registrada en
plan.md / research.md).

**Organization**: Tareas agrupadas por historia de usuario (US1–US7) en orden de
prioridad, para entrega incremental.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: puede ejecutarse en paralelo (archivos distintos, sin dependencias pendientes)
- **[Story]**: a qué historia pertenece (US1…US7)
- Cada tarea incluye la ruta exacta del archivo

## Path Conventions

SPA frontend-only existente. Todo bajo `src/`; las reglas en la raíz (`firestore.rules`).

---

## Phase 1: Setup (infraestructura compartida)

**Purpose**: preparar acceso a Auth y reglas de seguridad.

- [x] T001 [P] Exportar `auth = getAuth(app)` en `src/services/firebase/firebaseConfig.js` (importar `getAuth` de `firebase/auth`)
- [x] T002 [P] Crear `firestore.rules` en la raíz del repo con el contenido de `specs/001-admin-panel/contracts/firestore.rules.md` (lectura pública, escritura autenticada)
- [ ] T003 Configuración manual en la consola de Firebase (ver `quickstart.md`): habilitar Authentication → Email/Password, crear el usuario de la encargada, y publicar `firestore.rules`

**Checkpoint**: el proyecto puede autenticar y las escrituras quedan protegidas.

---

## Phase 2: Foundational (prerequisitos bloqueantes)

**Purpose**: piezas compartidas por todas las historias. **⚠️ Deben completarse antes de las historias.**

- [x] T004 Crear `src/context/AuthContext.jsx`: `AuthProvider` + hook `useAuth` con `onAuthStateChanged`, `login(email,password)`, `logout()`, y estados `user`/`loading` (contrato en `contracts/auth-context.md`)
- [x] T005 [P] Crear `src/services/propiedadesService.js`: `getPropiedades`, `getPropiedad`, `crearPropiedad`, `actualizarPropiedad`, `eliminarPropiedad`, `setDisponible`, `setDestacado` (contrato en `contracts/propiedades-service.md`)
- [x] T006 [P] Crear `src/components/Admin/admin.css` con estilos base del panel (layout, tabla, formulario, botones)
- [x] T007 Envolver la app con `AuthProvider` y registrar la ruta protegida `/admin` en `src/App.jsx`; eliminar la ruta `/admin123` y el import del `Admin` viejo

**Checkpoint**: base lista — pueden comenzar las historias.

---

## Phase 3: User Story 1 - Acceso seguro al panel (Priority: P1) 🎯 MVP

**Goal**: nadie entra al panel ni modifica datos sin iniciar sesión; la encargada entra con sus credenciales.

**Independent Test**: sin sesión, `/#/admin` muestra login; credenciales válidas → entra; inválidas → error; cerrar sesión → vuelve al login.

- [x] T008 [US1] Crear `src/components/Admin/ProtectedRoute.jsx`: muestra `<Loader/>` mientras `loading`, `<AdminLogin/>` si no hay `user`, y los children si hay sesión
- [x] T009 [US1] Crear `src/components/Admin/AdminLogin.jsx`: formulario email/contraseña que llama a `login()` y traduce errores de Firebase a mensajes claros en español (FR-004)
- [x] T010 [US1] Crear el shell de `src/components/Admin/AdminPanel.jsx`: encabezado del panel + botón "Cerrar sesión" (`logout()`)
- [x] T011 [US1] En `src/App.jsx`, envolver `AdminPanel` con `ProtectedRoute` en la ruta `/admin`

**Checkpoint**: US1 funcional — acceso protegido de punta a punta (cumple SC-003).

---

## Phase 4: User Story 2 - Ver y buscar propiedades (Priority: P1)

**Goal**: ver el inventario completo y encontrar una propiedad por nombre o categoría.

**Independent Test**: el listado muestra todas las propiedades; buscar por nombre filtra; elegir categoría filtra; sin coincidencias muestra "sin resultados".

- [x] T012 [US2] Crear `src/components/Admin/PropertyList.jsx`: tabla con nombre, categoría, precio, estado (disponible/vendida) y marca de destacada, cargando datos con `getPropiedades` (`src/services/propiedadesService.js`)
- [x] T013 [US2] Agregar buscador por nombre y filtro por categoría en `src/components/Admin/PropertyList.jsx`
- [x] T014 [US2] Manejar estados de carga y "sin resultados" / lista vacía en `src/components/Admin/PropertyList.jsx` (FR-009)
- [x] T015 [US2] Montar `PropertyList` como vista principal dentro de `src/components/Admin/AdminPanel.jsx`

**Checkpoint**: US1 + US2 funcionan; se ve y se busca el inventario.

---

## Phase 5: User Story 3 - Marcar vendida/disponible (Priority: P1)

**Goal**: cambiar el estado disponible/vendida con una acción desde el listado.

**Independent Test**: toggle en una propiedad disponible → vendida (y refleja en el sitio público); volver a disponible → revierte.

- [x] T016 [US3] Agregar control de estado disponible/vendida por fila en `src/components/Admin/PropertyList.jsx` usando `setDisponible`, con feedback (SweetAlert2 toast) y actualización en pantalla

**Checkpoint**: 🎯 **MVP P1 completo** (US1 + US2 + US3) — la encargada ya puede ver, buscar y vender.

---

## Phase 6: User Story 4 - Alta de propiedad con fotos (Priority: P2)

**Goal**: cargar una propiedad nueva con varias fotos, reordenar y elegir portada.

**Independent Test**: alta de cada categoría con varias fotos, reordenar, portada, validación de obligatorios, y aparece en listado + sitio público.

- [x] T017 [P] [US4] Crear `src/components/Admin/ImageUploader.jsx`: selección múltiple de archivos, miniaturas con preview, reordenar (◀/▶), marcar portada, quitar; trabaja con un array ordenado (data-model §"Representación interna")
- [x] T018 [US4] Crear `src/components/Admin/PropertyForm.jsx`: campos comunes + campos dinámicos por categoría (data-model "Campos por categoría") y validaciones VR-1…VR-9 (FR-014, FR-018, FR-019)
- [x] T019 [US4] En `PropertyForm`, integrar `ImageUploader`, subir las fotos nuevas con `uploadImageToCloudinary` (`src/services/cloudinary/cloudinaryService.js`) y mapear el array final a `img1`…`img10`
- [x] T020 [US4] Conectar acción "Nueva propiedad" en `AdminPanel`/`PropertyList` → `PropertyForm` en modo alta usando `crearPropiedad`, con feedback de éxito/error

**Checkpoint**: US4 funcional — alta completa con gestión de fotos.

---

## Phase 7: User Story 5 - Editar propiedad (Priority: P2)

**Goal**: editar cualquier dato/foto de una propiedad existente conservando su identidad.

**Independent Test**: abrir existente con form precargado, cambiar datos/fotos, guardar; cambios reflejados y sin duplicar.

- [x] T021 [US5] Extender `src/components/Admin/PropertyForm.jsx` para modo edición: precargar todos los campos y las imágenes existentes (como ítems `existente`) desde la propiedad
- [x] T022 [US5] Agregar acción "Editar" por fila en `src/components/Admin/PropertyList.jsx` → abre `PropertyForm` y guarda con `actualizarPropiedad` (conserva `id`, FR-017)

**Checkpoint**: US5 funcional — edición sin duplicados.

---

## Phase 8: User Story 6 - Destacar / quitar destacado (Priority: P3)

**Goal**: marcar/desmarcar destacada desde el listado.

**Independent Test**: destacar → figura en destacadas del sitio; quitar → revierte.

- [x] T023 [US6] Agregar control destacar/quitar por fila en `src/components/Admin/PropertyList.jsx` usando `setDestacado`, con feedback y actualización en pantalla

**Checkpoint**: US6 funcional.

---

## Phase 9: User Story 7 - Borrar propiedad (Priority: P3)

**Goal**: eliminar una propiedad con confirmación previa.

**Independent Test**: borrar pide confirmación; confirmar elimina del listado y sitio; cancelar no borra.

- [x] T024 [US7] Agregar acción "Borrar" por fila en `src/components/Admin/PropertyList.jsx`: confirmación con SweetAlert2, `eliminarPropiedad`, feedback y refresco de la lista (FR-020, FR-021)

**Checkpoint**: US7 funcional — todas las historias completas.

---

## Phase 10: Polish & Cross-Cutting

**Purpose**: limpieza, seguridad y validación final.

- [x] T025 [P] Eliminar `src/components/Admin/Admin.jsx` y `src/components/Admin/Admin.css` (reemplazados por el nuevo panel)
- [x] T026 [P] Verificar que `.env` está en `.gitignore` (no commitear secretos) y agregar `.claude/` al `.gitignore` si guarda credenciales
- [x] T027 Revisar responsividad del panel (mobile y desktop) en `src/components/Admin/admin.css`
- [ ] T028 Ejecutar la validación completa de `specs/001-admin-panel/quickstart.md` (US1–US7 + criterios SC) y confirmar que el sitio público no tiene regresiones (SC-004)
- [x] T029 [P] Ejecutar `npm run lint` y corregir warnings introducidos por los archivos nuevos

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sin dependencias.
- **Foundational (Phase 2)**: depende de Setup. **Bloquea todas las historias.**
- **US1 (Phase 3)**: depende de Foundational (AuthContext, routing).
- **US2 (Phase 4)**: depende de Foundational (service) + US1 (panel accesible).
- **US3 (Phase 5)**: depende de US2 (lista donde vive el toggle).
- **US4 (Phase 6)**: depende de Foundational (service) + US1; independiente de US2/US3.
- **US5 (Phase 7)**: depende de US4 (reutiliza `PropertyForm`) + US2 (acción en la lista).
- **US6 (Phase 8)**: depende de US2 (lista).
- **US7 (Phase 9)**: depende de US2 (lista).
- **Polish (Phase 10)**: depende de las historias incluidas.

### Within Each User Story

- Servicios/datos antes que UI.
- Componente base antes que integración.
- Historia completa y validada antes de pasar a la siguiente prioridad.

### Parallel Opportunities

- Setup: T001 y T002 en paralelo.
- Foundational: T005 (service) y T006 (css) en paralelo con T004; T007 al final.
- US4: T017 (ImageUploader) en paralelo con el inicio de T018 (PropertyForm).
- Polish: T025, T026, T029 en paralelo.

---

## Implementation Strategy

### MVP primero (P1: US1 + US2 + US3)

1. Phase 1 (Setup) → Phase 2 (Foundational).
2. Phase 3 (US1) → validar acceso seguro.
3. Phase 4 (US2) → validar listado/búsqueda.
4. Phase 5 (US3) → validar vender/disponible.
5. **PARAR y VALIDAR**: con esto la encargada ya gestiona lo esencial. Demo/entrega.

### Entrega incremental

6. US4 (alta con fotos) → validar → demo.
7. US5 (editar) → validar → demo.
8. US6 (destacar) y US7 (borrar) → validar → demo.
9. Phase 10 (Polish) → limpieza + validación quickstart completa.

---

## Notes

- `[P]` = archivos distintos, sin dependencias pendientes.
- Cada historia es un incremento independientemente testeable.
- Commit después de cada tarea o grupo lógico.
- Mantener el contrato `img1`…`img10` para no romper el sitio público (Principio III).
- Las tareas T003 (consola Firebase) son manuales y requieren acceso del propietario del
  proyecto Firebase.

# Feature Specification: Panel de administración v2 — UX/UI

**Feature Branch**: `002-admin-ux-v2`

**Created**: 2026-06-25

**Status**: Draft

**Input**: User description: "Hacer una versión 2.0 del panel admin: mejorar toda la UX/UI, que sea más simple de operar. Listado como tabla mejorada, formulario con vista previa en vivo, estilo limpio y más pulido."

## Contexto

Esta feature **mejora la experiencia** del panel ya entregado en
[001-admin-panel](../001-admin-panel/spec.md). No cambia el modelo de datos, las reglas
de seguridad ni el contrato con el sitio público: reescribe la capa de presentación
para que la encargada opere más rápido y con menos esfuerzo mental.

Toda la funcionalidad de v1 (login, listar, buscar, filtrar, alta, edición, marcar
vendida/disponible, destacar, borrar) se conserva.

## User Scenarios & Testing *(mandatory)*

Actor: **la encargada** — persona no técnica que administra las propiedades.

### User Story 1 - Operar el listado más rápido y claro (Priority: P1)

La encargada ve el inventario en una tabla pulida donde cada acción se entiende a
simple vista (iconos con su ayuda), y cambia el estado disponible/vendida con un solo
toque sobre un control visual, sin recargar toda la página.

**Why this priority**: gestionar el inventario es la tarea diaria. Hoy hay cuatro
botones de texto por fila que compiten entre sí y un cambio de estado poco visual.
Hacer esto rápido y claro es la mayor ganancia de la v2.

**Independent Test**: abrir el listado y verificar que las acciones se entienden sin
explicación; cambiar una propiedad a vendida con un toque y ver el cambio reflejado al
instante; verificar que editar, destacar y borrar siguen disponibles y claros.

**Acceptance Scenarios**:

1. **Given** el listado, **When** la encargada mira una fila, **Then** identifica sin
   ayuda cómo editar, cambiar estado, destacar y borrar.
2. **Given** una propiedad disponible, **When** toca el control de estado, **Then**
   pasa a vendida al instante, con confirmación visual y sin recargar toda la lista.
3. **Given** una propiedad, **When** usa destacar/borrar/editar, **Then** funcionan
   igual que en v1 (borrar pide confirmación).
4. **Given** muchas propiedades, **When** busca o filtra, **Then** la tabla responde
   con claridad sobre cuántas coinciden.

---

### User Story 2 - Cargar y editar viendo el resultado en vivo (Priority: P1)

Mientras la encargada completa el formulario de una propiedad, ve a un costado una
vista previa de cómo va a quedar la tarjeta (foto de portada, nombre, zona, precio,
datos), que se actualiza a medida que escribe y arma las fotos.

**Why this priority**: para una persona no técnica, ver el resultado en tiempo real
elimina la incertidumbre y reduce errores ("¿cómo va a quedar publicado?"). Es el
cambio que más baja la ansiedad de cargar.

**Independent Test**: abrir el formulario de alta, escribir nombre/precio/zona y elegir
fotos, y verificar que la vista previa refleja los cambios en vivo; abrir una propiedad
existente para editar y verificar que la preview parte de sus datos actuales.

**Acceptance Scenarios**:

1. **Given** el formulario de alta, **When** la encargada escribe o cambia un dato,
   **Then** la vista previa se actualiza al instante.
2. **Given** fotos cargadas, **When** cambia la portada o el orden, **Then** la preview
   muestra la portada elegida.
3. **Given** una propiedad existente, **When** la abre para editar, **Then** la preview
   refleja sus datos y fotos actuales desde el inicio.
4. **Given** la preview, **Then** se parece a cómo se ve realmente la propiedad en el
   sitio público (misma información principal).

---

### User Story 3 - Ver el estado del inventario de un vistazo (Priority: P2)

Al entrar al panel, la encargada ve un resumen rápido: cuántas propiedades hay en
total, cuántas disponibles, cuántas vendidas y cuántas destacadas.

**Why this priority**: da contexto inmediato y orienta el trabajo del día sin tener que
contar a mano. Mejora la sensación de control, aunque no bloquea las tareas.

**Independent Test**: entrar al panel y verificar que el resumen muestra números
correctos; marcar una propiedad como vendida y verificar que el resumen se actualiza.

**Acceptance Scenarios**:

1. **Given** propiedades cargadas, **When** la encargada entra al panel, **Then** ve el
   total y los conteos de disponibles, vendidas y destacadas.
2. **Given** un cambio de estado, **When** ocurre, **Then** los conteos del resumen se
   actualizan.

---

### User Story 4 - Saber que las fotos se están subiendo (Priority: P3)

Al guardar una propiedad con fotos nuevas, la encargada ve un indicador de progreso
("subiendo foto X de Y") en lugar de un simple "guardando", para saber que el sistema
está trabajando y no cerrar la ventana.

**Why this priority**: subir varias fotos puede demorar; sin señal de avance, la
encargada puede pensar que se colgó. Mejora la confianza, pero es secundario.

**Independent Test**: cargar una propiedad con varias fotos y verificar que durante el
guardado se ve el avance de la subida.

**Acceptance Scenarios**:

1. **Given** una propiedad con fotos nuevas, **When** la encargada guarda, **Then** ve
   el progreso de la subida (cuántas fotos van).
2. **Given** que la subida termina, **When** se completa, **Then** ve la confirmación de
   guardado.

### Edge Cases

- **Sin propiedades**: el resumen muestra ceros y el listado muestra un estado vacío
  amable con un llamado a "cargar la primera".
- **Pantalla chica (celular)**: la tabla y el formulario con vista previa siguen siendo
  usables (la preview se reubica sin tapar el formulario).
- **Acciones solo con iconos**: cada icono tiene una ayuda visible (tooltip/etiqueta)
  para no depender de adivinar su significado.
- **Una propiedad sin foto** (datos viejos): la vista previa y la fila muestran un
  marcador en lugar de romperse.

## Requirements *(mandatory)*

### Functional Requirements

**Listado (US1)**

- **FR-001**: El listado MUST presentar las acciones por fila mediante iconos con ayuda
  visible (tooltip/etiqueta) comprensibles para una persona no técnica.
- **FR-002**: El sistema MUST permitir cambiar disponible/vendida con una sola acción
  sobre un control visual de estado, reflejando el cambio al instante sin recargar toda
  la lista.
- **FR-003**: El listado MUST conservar todas las acciones de v1: editar, destacar/quitar
  destaque y borrar (con confirmación).
- **FR-004**: El sistema MUST conservar la búsqueda por nombre y el filtro por categoría,
  indicando cuántas propiedades coinciden.

**Formulario con vista previa (US2)**

- **FR-005**: El formulario de alta/edición MUST mostrar una vista previa de la
  propiedad que se actualice en vivo con los datos ingresados.
- **FR-006**: La vista previa MUST reflejar la foto de portada elegida y los datos
  principales (nombre, zona/ubicación, precio y datos según categoría).
- **FR-007**: En edición, la vista previa MUST partir de los datos y fotos actuales de
  la propiedad.
- **FR-008**: La vista previa MUST representar de forma fiel la información principal que
  se ve en el sitio público.

**Resumen (US3)**

- **FR-009**: El panel MUST mostrar al inicio un resumen con el total de propiedades y
  los conteos de disponibles, vendidas y destacadas.
- **FR-010**: El resumen MUST reflejar los cambios de estado realizados en el panel.

**Progreso de subida (US4)**

- **FR-011**: Al guardar con fotos nuevas, el sistema MUST mostrar el avance de la
  subida (cuántas fotos van del total).

**Transversales (estilo y consistencia)**

- **FR-012**: La interfaz MUST usar un set de iconos consistente (no emojis sueltos) y
  un estilo visual limpio y pulido (tipografía, espaciado, estados de hover/foco).
- **FR-013**: El panel MUST ser usable en celular y en computadora.
- **FR-014**: La v2 MUST conservar toda la funcionalidad de v1 sin pérdidas.
- **FR-015**: La v2 MUST mantener el contrato de datos y NO romper el sitio público
  (mismo esquema de propiedades e imágenes).
- **FR-016**: Toda operación MUST seguir dando feedback claro de éxito/error, en español.

### Key Entities

Sin cambios respecto a v1. Se reutiliza la entidad **Propiedad** definida en
[001-admin-panel/data-model.md](../001-admin-panel/data-model.md).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Marcar una propiedad como vendida/disponible se hace en **1 acción** (vs.
  el botón de texto de v1) y el cambio se ve al instante.
- **SC-002**: Al entrar al panel, la encargada identifica el estado del inventario
  (total/disponibles/vendidas/destacadas) en **menos de 5 segundos**.
- **SC-003**: Al cargar una propiedad, la encargada ve la vista previa actualizándose y
  puede publicar sabiendo cómo quedará, **sin pre-visualizar en el sitio público**.
- **SC-004**: La v2 conserva el 100% de las funciones de v1 y no introduce regresiones
  en el sitio público.
- **SC-005**: En una prueba de usabilidad, la encargada interpreta correctamente todas
  las acciones del listado (iconos) **sin instrucciones**.

## Assumptions

- Se construye sobre la v1 ya entregada; se reutilizan autenticación, servicio de datos,
  modelo de propiedad y reglas de Firestore.
- No se cambia el esquema de datos ni se migran propiedades existentes.
- Se reutilizan las librerías ya presentes (iconos de MUI, animaciones de framer-motion,
  alertas de SweetAlert2) antes de incorporar dependencias nuevas.
- El público y el idioma siguen siendo los mismos (encargada no técnica, español).
- La vista previa busca ser representativa, no un clon pixel-perfect del sitio público.

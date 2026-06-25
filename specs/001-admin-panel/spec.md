# Feature Specification: Panel de administración de propiedades

**Feature Branch**: `001-admin-panel`

**Created**: 2026-06-25

**Status**: Draft

**Input**: User description: "Panel de administración simple para que la persona encargada de subir las propiedades lo pueda manejar tranquila (alta, edición, marcar vendida, destacar, borrar) con acceso protegido por login."

## User Scenarios & Testing *(mandatory)*

Actor principal: **la encargada** — persona no técnica que administra las publicaciones
de propiedades de la inmobiliaria.

### User Story 1 - Acceso seguro al panel (Priority: P1)

La encargada abre el panel de administración, ingresa sus credenciales y entra. Sin
credenciales válidas, nadie puede ver el panel ni modificar propiedades.

**Why this priority**: hoy el área de administración es una dirección "secreta" sin
login, y cualquiera que la conozca puede crear o alterar propiedades. Cerrar este
acceso es la base de todo lo demás: sin esto, el resto de las funciones serían un
riesgo de seguridad.

**Independent Test**: intentar abrir el panel sin haber iniciado sesión y verificar
que se bloquea; iniciar sesión con credenciales válidas y verificar que se accede;
iniciar sesión con credenciales inválidas y verificar que se rechaza con un mensaje
claro.

**Acceptance Scenarios**:

1. **Given** una persona sin sesión iniciada, **When** intenta abrir cualquier
   pantalla del panel, **Then** el sistema la redirige al login y no muestra ni
   permite modificar datos.
2. **Given** la encargada con credenciales válidas, **When** inicia sesión, **Then**
   accede al panel y ve la lista de propiedades.
3. **Given** credenciales inválidas, **When** intenta iniciar sesión, **Then** el
   sistema muestra un mensaje de error entendible y no concede acceso.
4. **Given** una sesión iniciada, **When** la encargada cierra sesión, **Then** el
   sistema vuelve al login y deja de permitir operaciones.

---

### User Story 2 - Ver y buscar las propiedades cargadas (Priority: P1)

La encargada ve un listado de todas las propiedades publicadas, con su dato principal
(nombre, categoría, precio, estado disponible/vendida y si está destacada), y puede
buscar por nombre y filtrar por categoría para encontrar una rápido.

**Why this priority**: hoy no existe ninguna vista de lo que está cargado; sin poder
ver el inventario, no se puede gestionar nada. Es la base para vender, editar,
destacar o borrar.

**Independent Test**: con propiedades existentes en el sistema, abrir el panel y
verificar que aparecen todas; escribir parte de un nombre y verificar que la lista se
reduce a las coincidencias; elegir una categoría y verificar el filtrado.

**Acceptance Scenarios**:

1. **Given** propiedades ya cargadas, **When** la encargada entra al panel, **Then**
   ve la lista completa con nombre, categoría, precio, estado y marca de destacada.
2. **Given** la lista visible, **When** escribe parte de un nombre en el buscador,
   **Then** la lista muestra solo las propiedades cuyo nombre coincide.
3. **Given** la lista visible, **When** elige una categoría, **Then** la lista muestra
   solo las propiedades de esa categoría.
4. **Given** que no hay propiedades (o ninguna coincide con la búsqueda), **When**
   mira la lista, **Then** ve un mensaje claro de "sin resultados" en lugar de una
   pantalla vacía.

---

### User Story 3 - Marcar una propiedad como vendida o disponible (Priority: P1)

Desde el listado, la encargada cambia el estado de una propiedad entre "disponible" y
"vendida" con una sola acción, y el cambio se refleja en el sitio público.

**Why this priority**: es la operación más frecuente del día a día y hoy es imposible
sin pedirle al desarrollador que lo toque a mano. Entrega valor inmediato.

**Independent Test**: tomar una propiedad disponible, marcarla como vendida y verificar
que queda marcada como vendida en el panel y en el sitio público; volver a marcarla
disponible y verificar que se revierte.

**Acceptance Scenarios**:

1. **Given** una propiedad disponible, **When** la encargada la marca como vendida,
   **Then** el sistema guarda el cambio y la propiedad aparece como vendida.
2. **Given** una propiedad vendida, **When** la encargada la marca como disponible,
   **Then** el sistema guarda el cambio y la propiedad vuelve a aparecer como
   disponible.
3. **Given** un cambio de estado, **When** se guarda, **Then** el sistema confirma
   visualmente el resultado (éxito o error).

---

### User Story 4 - Cargar una propiedad nueva con sus fotos (Priority: P2)

La encargada completa los datos de una propiedad nueva (según su categoría) y sube
varias fotos a la vez, puede reordenarlas y elegir cuál es la portada, y la publica.

**Why this priority**: es la tarea central del rol. Funciona en la versión actual pero
de forma engorrosa (una foto por vez, sin reordenar, sin saber cuál es la portada);
mejorarla reduce el tiempo y los errores. Depende de poder ver el listado (US2).

**Independent Test**: cargar una propiedad de cada categoría con varias fotos,
reordenarlas, elegir portada y guardar; verificar que aparece en el listado y en el
sitio público con la portada elegida.

**Acceptance Scenarios**:

1. **Given** la encargada en el formulario de alta, **When** elige una categoría,
   **Then** el formulario muestra solo los campos que corresponden a esa categoría.
2. **Given** el formulario, **When** selecciona varias fotos juntas, **Then** todas se
   suben y se muestran como miniaturas en el orden de carga.
3. **Given** varias fotos cargadas, **When** las reordena o elige una como portada,
   **Then** ese orden se respeta al guardar y la portada es la primera imagen visible.
4. **Given** datos obligatorios incompletos (sin nombre, precio o al menos una foto),
   **When** intenta guardar, **Then** el sistema lo impide y señala qué falta.
5. **Given** datos válidos, **When** guarda, **Then** la propiedad queda publicada y
   visible en el listado y en el sitio público.

---

### User Story 5 - Editar una propiedad existente (Priority: P2)

La encargada abre una propiedad ya cargada, modifica cualquier dato (precio,
descripción, fotos, etc.) y guarda los cambios.

**Why this priority**: corregir errores y actualizar precios es habitual; hoy no se
puede editar, solo crear. Depende del listado (US2).

**Independent Test**: editar el precio y la descripción de una propiedad existente,
agregar y quitar una foto, guardar y verificar los cambios en el listado y el sitio
público.

**Acceptance Scenarios**:

1. **Given** una propiedad existente, **When** la encargada la abre para editar,
   **Then** el formulario aparece precargado con todos sus datos y fotos actuales.
2. **Given** el formulario de edición, **When** cambia datos y/o fotos y guarda,
   **Then** el sistema actualiza la propiedad conservando su identidad (no crea una
   duplicada).
3. **Given** una edición guardada, **When** se vuelve al listado, **Then** los cambios
   se reflejan de inmediato.

---

### User Story 6 - Destacar o quitar de destacados (Priority: P3)

La encargada marca o desmarca una propiedad como "destacada" para controlar cuáles se
resaltan en el sitio.

**Why this priority**: útil para manejar la vitrina de destacadas, pero no bloquea las
tareas críticas. Depende del listado (US2).

**Independent Test**: destacar una propiedad y verificar que figura como destacada en
el panel y en la sección de destacadas del sitio; quitarle el destaque y verificar que
se revierte.

**Acceptance Scenarios**:

1. **Given** una propiedad no destacada, **When** la encargada la destaca, **Then** el
   sistema guarda el cambio y la propiedad figura como destacada.
2. **Given** una propiedad destacada, **When** le quita el destaque, **Then** el
   sistema guarda el cambio y deja de figurar como destacada.

---

### User Story 7 - Borrar una propiedad (Priority: P3)

La encargada elimina una propiedad que ya no se publica, con una confirmación previa
para evitar borrados accidentales.

**Why this priority**: necesario para mantener el inventario limpio, pero menos
frecuente y de mayor riesgo, por eso queda al final y con confirmación.

**Independent Test**: borrar una propiedad de prueba; verificar que pide confirmación,
que tras confirmar desaparece del listado y del sitio público, y que al cancelar no se
borra nada.

**Acceptance Scenarios**:

1. **Given** una propiedad en el listado, **When** la encargada pide borrarla, **Then**
   el sistema pide confirmación explícita antes de eliminar.
2. **Given** el pedido de confirmación, **When** confirma, **Then** la propiedad se
   elimina y desaparece del listado y del sitio público.
3. **Given** el pedido de confirmación, **When** cancela, **Then** no se elimina nada.

### Edge Cases

- **Archivo inválido o foto muy pesada**: si se elige un archivo que no es imagen o
  excede un tamaño razonable, el sistema lo rechaza con un aviso claro y no rompe la
  carga del resto.
- **Pérdida de conexión durante una carga**: si la subida de fotos o el guardado falla
  por conexión, el sistema avisa y no deja la propiedad guardada a medias ni pierde lo
  ya ingresado en el formulario.
- **Nombres repetidos**: dos propiedades pueden tener el mismo nombre sin que una pise
  a la otra; cada una conserva su identidad propia.
- **Guardado incompleto**: intentar guardar sin los datos obligatorios se impide con un
  mensaje que indica qué falta.
- **Sesión expirada**: si la sesión vence mientras se trabaja, al intentar guardar el
  sistema pide volver a iniciar sesión en lugar de fallar de forma confusa.
- **Borrado y fotos asociadas**: al borrar una propiedad queda definido qué ocurre con
  sus fotos (ver Assumptions).

## Requirements *(mandatory)*

### Functional Requirements

**Acceso y seguridad**

- **FR-001**: El sistema MUST exigir inicio de sesión para acceder a cualquier función
  del panel de administración.
- **FR-002**: El sistema MUST impedir la lectura del panel y toda modificación de
  propiedades a quien no haya iniciado sesión válidamente, incluso si conoce la
  dirección del panel.
- **FR-003**: El sistema MUST permitir cerrar sesión.
- **FR-004**: El sistema MUST mostrar un mensaje de error entendible cuando las
  credenciales sean inválidas, sin revelar detalles técnicos.
- **FR-005**: La autorización para modificar datos MUST aplicarse del lado del
  servidor/almacenamiento, no solo en la interfaz.

**Listado y búsqueda**

- **FR-006**: El sistema MUST mostrar un listado de todas las propiedades con, al
  menos, nombre, categoría, precio, estado (disponible/vendida) y marca de destacada.
- **FR-007**: El sistema MUST permitir buscar propiedades por nombre.
- **FR-008**: El sistema MUST permitir filtrar el listado por categoría.
- **FR-009**: El sistema MUST mostrar un mensaje claro cuando no haya propiedades o
  ninguna coincida con la búsqueda/filtro.

**Gestión de estado**

- **FR-010**: La encargada MUST poder cambiar el estado de una propiedad entre
  disponible y vendida desde el listado, con una sola acción.
- **FR-011**: La encargada MUST poder marcar y desmarcar una propiedad como destacada.
- **FR-012**: Los cambios de estado y destaque MUST reflejarse en el sitio público.

**Alta y edición**

- **FR-013**: La encargada MUST poder crear una propiedad nueva ingresando sus datos.
- **FR-014**: El formulario MUST mostrar los campos correspondientes a la categoría
  elegida (las categorías sin ambientes/dormitorios no los piden).
- **FR-015**: La encargada MUST poder subir varias fotos para una propiedad (hasta el
  máximo soportado), verlas como miniaturas, reordenarlas, elegir la portada y quitar
  alguna antes de guardar.
- **FR-016**: La encargada MUST poder editar una propiedad existente con el formulario
  precargado con sus datos y fotos actuales.
- **FR-017**: Al editar, el sistema MUST conservar la identidad de la propiedad (no
  crear duplicados).
- **FR-018**: El sistema MUST validar los datos obligatorios (al menos nombre, precio,
  categoría y una foto) antes de guardar, e indicar qué falta si la validación no pasa.
- **FR-019**: El sistema MUST guardar los valores numéricos como números y los estados
  como valores booleanos explícitos.

**Borrado**

- **FR-020**: La encargada MUST poder borrar una propiedad, con confirmación explícita
  previa.
- **FR-021**: Tras confirmar el borrado, el sistema MUST eliminar la propiedad del
  listado y del sitio público.

**Transversales**

- **FR-022**: El sistema MUST dar feedback visible del resultado (éxito o error) de
  cada operación de guardado, cambio de estado o borrado.
- **FR-023**: El sistema MUST mantener el formato de datos compatible con el sitio
  público existente, de modo que las propiedades ya cargadas se sigan viendo y se
  puedan editar sin intervención manual.
- **FR-024**: La interfaz del panel MUST estar en español y usar etiquetas claras para
  una persona no técnica.

### Key Entities *(include if feature involves data)*

- **Propiedad**: una publicación inmobiliaria. Atributos principales: nombre, precio,
  categoría (casas, departamentos, locales, terrenos, campos), subcategoría (según
  categoría), descripción, ubicación, zona, superficie, y —cuando la categoría lo
  amerita— ambientes, dormitorios y baños. Estados: disponible/vendida y destacada/no
  destacada. Tiene de 1 a 10 imágenes con un orden definido, donde la primera es la
  portada.
- **Usuario administrador**: persona autorizada a gestionar propiedades. Posee
  credenciales de acceso. No requiere roles ni permisos granulares en esta versión.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: La encargada puede cargar una propiedad completa con fotos, de punta a
  punta, en menos de 5 minutos y sin ayuda técnica.
- **SC-002**: Marcar una propiedad como vendida o disponible se hace en 3 acciones o
  menos y en menos de 10 segundos.
- **SC-003**: Ninguna persona sin credenciales válidas puede ver el panel ni modificar
  propiedades (0 accesos no autorizados).
- **SC-004**: El 100% de las propiedades ya existentes se siguen mostrando
  correctamente en el sitio público después de la entrega.
- **SC-005**: En una prueba de usabilidad, la encargada completa las 5 tareas
  frecuentes (cargar, buscar, vender, destacar, borrar) en el primer intento y sin
  instrucciones escritas.
- **SC-006**: Durante el primer mes, las tareas del día a día (cargar, editar, vender,
  destacar, borrar) se realizan con cero intervenciones del desarrollador.

## Assumptions

- Una sola encargada (o muy pocas personas de confianza) administra las propiedades; no
  se requiere gestión de múltiples roles ni permisos diferenciados en esta versión.
- Las credenciales de acceso las crea el administrador/desarrollador de forma manual;
  no hay auto-registro abierto al público.
- Se reutilizan el almacenamiento de imágenes y la base de datos ya existentes; no se
  migran los datos actuales.
- Se mantiene el esquema de hasta 10 imágenes por propiedad usado hoy por el sitio
  público.
- El idioma del panel es español y el público objetivo es no técnico.
- Se asume conexión a internet estable durante el uso del panel.
- Al borrar una propiedad se elimina su registro; la limpieza de las imágenes en el
  almacenamiento puede quedar como tarea diferida y no bloquea esta versión (a
  confirmar en el plan).

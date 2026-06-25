<!--
SYNC IMPACT REPORT
==================
Version change: (sin versión) → 1.0.0
Ratification: primera adopción (2026-06-25)

Principios definidos:
  I.   Simplicidad operativa para usuarias no técnicas
  II.  Seguridad por defecto (no confiar en el cliente)
  III. No romper el sitio público
  IV.  Reutilizar el stack existente (YAGNI)
  V.   Integridad del modelo de datos

Secciones agregadas:
  - Core Principles (5 principios)
  - Restricciones Técnicas
  - Flujo de Desarrollo (Spec-Driven Development)
  - Governance

Plantillas revisadas para consistencia:
  ✅ .specify/templates/plan-template.md  (Constitution Check alineado)
  ✅ .specify/templates/spec-template.md  (enfoque en valor de usuario, sin detalles técnicos)
  ✅ .specify/templates/tasks-template.md (categorías de tareas compatibles)

TODOs pendientes: ninguno
-->

# Constitución — Orlandi Propiedades

Esta constitución define los principios no negociables del proyecto. Aplica a todo
el código del sitio público y, en particular, al panel de administración interno.

## Core Principles

### I. Simplicidad operativa para usuarias no técnicas

El panel de administración DEBE poder usarse sin conocimientos técnicos. La persona
que carga propiedades no programa ni entiende de bases de datos.

- Cada acción frecuente (cargar, marcar vendida, destacar, editar, borrar) DEBE
  resolverse en la menor cantidad de pasos posible y con etiquetas en español claro.
- Toda acción destructiva (borrar) DEBE pedir confirmación explícita.
- El sistema DEBE dar feedback visible de éxito/error en cada operación (nada de
  acciones silenciosas).
- Ante un error, el mensaje DEBE ser entendible por una persona no técnica; los
  detalles técnicos van a la consola, no a la pantalla.

**Rationale**: el valor del panel se mide por si la encargada puede manejarlo
"tranquila", sin depender del desarrollador para tareas del día a día.

### II. Seguridad por defecto (no confiar en el cliente)

El acceso de escritura a los datos DEBE estar protegido tanto en la interfaz como
en el backend.

- El panel DEBE estar detrás de autenticación real; no alcanza con ocultar una ruta.
- Las reglas de Firestore DEBEN exigir usuario autenticado para escribir; la lectura
  pública se permite solo donde el sitio la necesita.
- Los secretos (API keys privadas, upload presets sensibles) NO DEBEN commitearse;
  van en variables de entorno.
- La validación del cliente es para UX; la autorización real vive en las reglas del
  backend.

**Rationale**: una ruta secreta no es seguridad. Si las reglas confían en el cliente,
cualquiera puede escribir en la base saltándose la interfaz.

### III. No romper el sitio público

Los cambios en el panel NO DEBEN alterar el contrato de datos que consume el sitio
público existente.

- El formato de los documentos de `propiedades` (incluyendo el esquema de imágenes
  `img1`…`img10` y los campos por categoría) DEBE permanecer compatible con las
  vistas públicas ya existentes.
- Cualquier cambio de esquema DEBE ser retrocompatible o venir con una migración
  explícita de los datos existentes.
- Las propiedades ya cargadas DEBEN seguir mostrándose y siendo editables sin
  intervención manual.

**Rationale**: el sitio ya está en producción con datos reales; la prioridad es no
generar regresiones visibles para los visitantes.

### IV. Reutilizar el stack existente (YAGNI)

NO se introducen nuevas tecnologías, servicios o dependencias salvo necesidad
justificada y documentada.

- La solución DEBE construirse sobre lo que ya existe: React + Vite, Firebase
  (Firestore + Auth) y Cloudinary.
- Agregar un servidor propio, una base de datos nueva o un framework adicional
  requiere justificarlo en el plan, bajo "Complexity Tracking".
- Se prefiere borrar código repetido antes que agregar más (el formulario actual con
  10 bloques de imagen duplicados es deuda a eliminar, no a copiar).

**Rationale**: el proyecto lo mantiene un equipo chico; cada pieza nueva es costo de
mantenimiento futuro.

### V. Integridad del modelo de datos

El documento de propiedad es la fuente de verdad y DEBE guardarse consistente.

- Antes de escribir, los campos obligatorios (al menos nombre, precio, categoría y
  una imagen) DEBEN estar validados.
- Los campos numéricos (precio, superficie, ambientes, baños, dormitorios) DEBEN
  guardarse como números, no como texto.
- Los estados booleanos (`stock` = disponible/vendida, `destacados`) DEBEN tener un
  valor explícito siempre.
- Los campos específicos por categoría DEBEN respetar las reglas ya vigentes (p. ej.
  terrenos y campos no tienen ambientes/dormitorios).

**Rationale**: datos inconsistentes rompen los filtros, el orden y las tarjetas del
sitio público.

## Restricciones Técnicas

- **Frontend**: React 18 + Vite. Ruteo con React Router (HashRouter actual).
- **Datos**: Firebase Firestore, colección `propiedades`.
- **Autenticación**: Firebase Authentication (email/contraseña).
- **Imágenes**: Cloudinary mediante upload preset desde el cliente.
- **UI**: se reutilizan los componentes y estilos existentes (MUI, React-Bootstrap,
  SweetAlert2) antes de incorporar librerías nuevas.
- Los secretos se gestionan vía `.env` (Vite `VITE_*`) y nunca se commitean.

## Flujo de Desarrollo (Spec-Driven Development)

El proyecto sigue Spec-Driven Development con GitHub Spec Kit. El orden es:

1. `constitution` — principios (este documento).
2. `specify` — especificación funcional (el QUÉ y el PORQUÉ, sin detalles de código).
3. `clarify` — resolver ambigüedades de alto impacto antes de planificar.
4. `plan` — plan técnico (el CÓMO), respetando esta constitución.
5. `tasks` — tareas accionables y ordenadas.
6. `implement` — implementación siguiendo las tareas.

Reglas:

- La especificación NO contiene decisiones de implementación; esas van al plan.
- El plan DEBE incluir un "Constitution Check"; cualquier violación se justifica en
  "Complexity Tracking" o se elimina.
- No se empieza a implementar sin spec y plan aprobados.

## Governance

- Esta constitución prevalece sobre preferencias personales o costumbres previas.
- Toda enmienda se documenta en este archivo, con su Sync Impact Report y un bump de
  versión según versionado semántico:
  - **MAJOR**: se elimina o redefine un principio de forma incompatible.
  - **MINOR**: se agrega un principio o sección, o se amplía guía de forma material.
  - **PATCH**: aclaraciones, correcciones de redacción, ajustes no semánticos.
- Cada cambio de código relevante DEBE poder explicarse en términos de estos
  principios; si los contradice, se corrige el cambio o se enmienda la constitución
  de forma explícita.

**Version**: 1.0.0 | **Ratified**: 2026-06-25 | **Last Amended**: 2026-06-25

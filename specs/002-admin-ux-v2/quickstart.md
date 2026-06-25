# Quickstart — Validación del panel v2 (UX/UI)

Validación manual. Requiere el panel v1 ya operativo (login + reglas de Firestore
publicadas, ver [001 quickstart](../001-admin-panel/quickstart.md)).

## Levantar

```powershell
npm run dev
```

Entrar a `http://localhost:5173/#/admin` e iniciar sesión.

## Escenarios (mapeados a las User Stories)

### US1 — Listado más claro y accionable (P1)

1. El listado se ve prolijo; cada fila muestra acciones con **iconos** y, al pasar el
   mouse / mantener, una **ayuda** (tooltip) que explica cada una.
2. Tocar el **control de estado** de una propiedad disponible → pasa a **vendida al
   instante** (sin recargar toda la tabla) y con confirmación visual.
3. Volver a tocarlo → vuelve a disponible.
4. Editar / destacar / borrar siguen funcionando (borrar pide confirmación).
5. Buscar y filtrar siguen funcionando e indican cuántas coinciden.

### US2 — Formulario con vista previa en vivo (P1)

1. "Nueva propiedad" → a un costado aparece una **tarjeta de vista previa**.
2. Escribir nombre, precio, zona, ubicación → la preview se **actualiza en vivo**.
3. Cambiar categoría → la preview muestra los datos correspondientes.
4. Agregar fotos y elegir portada → la preview muestra esa portada.
5. Editar una propiedad existente → la preview **parte de sus datos y fotos actuales**.
6. La preview se parece a cómo se ve la propiedad en el sitio público.

### US3 — Resumen del inventario (P2)

1. Al entrar, arriba se ve el **resumen**: total, disponibles, vendidas, destacadas, con
   números correctos.
2. Marcar una propiedad como vendida → los conteos se **actualizan** sin recargar.

### US4 — Progreso de subida (P3)

1. Cargar una propiedad con varias fotos nuevas y guardar → se ve **"subiendo foto X de
   Y…"** durante la subida.
2. Al terminar → confirmación de guardado.

### Responsivo

1. En pantalla de celular: la tabla y el formulario con preview siguen siendo usables
   (la preview se reubica sin tapar el formulario).

## No-regresión (importante)

- [ ] Toda la funcionalidad de v1 sigue disponible (login, listar, buscar, filtrar,
      alta, edición, vender, destacar, borrar).
- [ ] El **sitio público** no cambió: las tarjetas, el detalle, los filtros y las
      destacadas se ven igual que antes (mismo esquema de datos `img1…img10`).
- [ ] `npm run build` pasa sin errores.

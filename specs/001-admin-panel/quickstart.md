# Quickstart — Validación del panel de administración

Guía para verificar que la feature funciona de punta a punta. Validación **manual**
(el proyecto no tiene suite automatizada).

## Prerrequisitos (configuración una sola vez)

Estos pasos son **manuales** en la consola de Firebase y los hace el desarrollador.

1. **Habilitar Authentication → Email/Password**
   - Firebase Console → Authentication → Sign-in method → habilitar "Correo
     electrónico/contraseña".
2. **Crear el usuario de la encargada**
   - Authentication → Users → Add user → email + contraseña. Entregar esas credenciales
     a la encargada.
3. **Publicar las reglas de Firestore**
   - Copiar el contenido de [`firestore.rules`](../../firestore.rules) (raíz del repo)
     en Firestore Database → Rules → Publish.
4. **Variables de entorno** (`.env`, ya usadas por Cloudinary)
   - `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` configuradas.

## Levantar el proyecto

```powershell
npm install
npm run dev
```

Abrir el panel en `http://localhost:5173/#/admin`.

## Escenarios de validación (mapeados a las User Stories)

### US1 — Acceso seguro (P1)

1. Sin iniciar sesión, ir a `/#/admin` → debe mostrar el **login**, no el panel.
2. Ingresar credenciales inválidas → mensaje de error claro, sin acceso.
3. Ingresar las credenciales válidas → entra al panel y ve el listado.
4. Cerrar sesión → vuelve al login.
5. (Backend) En la consola de Firebase, intentar una escritura sin sesión / revisar el
   simulador de reglas: create/update/delete **denegado** sin auth; lectura permitida.

### US2 — Ver y buscar (P1)

1. El listado muestra todas las propiedades con nombre, categoría, precio, estado y
   destacada.
2. Escribir parte de un nombre → la lista se filtra por coincidencia.
3. Elegir una categoría → la lista muestra solo esa categoría.
4. Buscar algo inexistente → mensaje de "sin resultados".

### US3 — Marcar vendida/disponible (P1)

1. En una propiedad disponible, tocar el toggle → queda **vendida** (confirmación
   visible).
2. Abrir el sitio público → esa propiedad aparece como vendida.
3. Volver a marcarla disponible → se revierte.

### US4 — Alta con fotos (P2)

1. "Nueva propiedad" → elegir categoría → el formulario muestra solo los campos de esa
   categoría.
2. Seleccionar varias fotos juntas → aparecen como miniaturas en orden.
3. Reordenar y elegir portada → el orden se respeta.
4. Intentar guardar sin nombre / precio / foto → se impide e indica qué falta.
5. Completar y guardar → aparece en el listado y en el sitio público con la portada
   elegida. Verificar que se cargó en **menos de 5 minutos** (SC-001).

### US5 — Editar (P2)

1. Abrir una propiedad existente → formulario precargado con sus datos y fotos.
2. Cambiar precio y descripción, agregar y quitar una foto → guardar.
3. El listado y el sitio público reflejan los cambios; no se duplicó la propiedad.

### US6 — Destacar (P3)

1. Destacar una propiedad → figura como destacada en el panel y en la sección de
   destacadas del sitio.
2. Quitar el destaque → se revierte.

### US7 — Borrar (P3)

1. Borrar una propiedad → pide **confirmación**.
2. Confirmar → desaparece del listado y del sitio público.
3. Repetir y **cancelar** → no se borra nada.

## Criterios de aceptación de la entrega

- [ ] Todas las propiedades existentes se siguen viendo en el sitio público (SC-004).
- [ ] Sin credenciales válidas no se puede ver el panel ni escribir (SC-003).
- [ ] Las 5 tareas frecuentes se completan en el primer intento sin instrucciones
      (SC-005).
- [ ] El sitio público no presenta regresiones (tarjetas, detalle, filtros, destacadas).

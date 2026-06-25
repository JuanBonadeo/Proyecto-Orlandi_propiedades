# Research — Panel de administración de propiedades

Decisiones técnicas (Phase 0). Formato: Decisión / Motivo / Alternativas consideradas.

## 1. Autenticación de la encargada

**Decisión**: Firebase Authentication con proveedor **email/contraseña**. Se crea
1 usuario para la encargada desde la consola de Firebase (sin auto-registro público).

**Motivo**: el proyecto ya usa Firebase; `firebase/auth` no agrega dependencias nuevas.
Email/contraseña es lo más simple de explicar y usar para una persona no técnica, y la
persistencia de sesión del SDK evita que tenga que loguearse cada vez.

**Alternativas consideradas**:
- *Contraseña hardcodeada en el front*: rechazada — no aporta seguridad real (queda en
  el bundle) y no permite cerrar las reglas de Firestore (viola Principio II).
- *Google Sign-In*: válido, pero ata el acceso a una cuenta Google concreta y agrega
  fricción de configuración (OAuth consent). Email/contraseña es más directo para 1 par
  de credenciales entregadas a mano.
- *Backend propio con sesiones*: rechazada — introduce un servidor que hoy no existe
  (viola Principio IV / YAGNI).

## 2. Autorización real (no confiar en el cliente)

**Decisión**: reglas de Firestore con **lectura pública** en `propiedades` y
**escritura solo autenticada** (`allow write: if request.auth != null`). Se versiona
`firestore.rules` en la raíz del repo y se publica en la consola de Firebase.

**Motivo**: el sitio público lee `propiedades` sin login, así que la lectura debe seguir
abierta. La escritura (create/update/delete) pasa a requerir sesión, cerrando el agujero
actual. Es el único punto de autorización confiable en una app sin backend.

**Alternativas consideradas**:
- *Reglas totalmente abiertas* (estado probable actual): rechazada — cualquiera puede
  alterar la base.
- *Lectura también autenticada*: rompería el sitio público (Principio III).

**Riesgo/acción**: publicar las reglas es un paso manual en la consola de Firebase
(no automatizable desde el repo sin Firebase CLI). Se documenta en `quickstart.md`.

## 3. Identidad de los documentos (ID de propiedad)

**Decisión**: para **altas nuevas**, usar ID autogenerado por Firestore (`addDoc`).
Para **ediciones**, actualizar por el `id` existente (`updateDoc`) sin recrear el
documento. El `nombre` pasa a ser un campo editable más, desacoplado del ID.

**Motivo**: hoy el ID del documento es el nombre en mayúsculas con guiones
(`setDoc(doc(db,'propiedades', NOMBRE))`). Eso causa dos problemas: (a) dos propiedades
con el mismo nombre se pisan; (b) editar el nombre obligaría a recrear el documento.
Con ID autogenerado ambos desaparecen y se cumple el edge case "nombres repetidos" y
el FR-017 (editar conserva identidad).

**Compatibilidad**: las vistas públicas leen la propiedad por `doc.id`
(`getDoc(doc(db,'propiedades', productId))`) y enlazan con `/producto/:id`. Funciona
igual con IDs autogenerados; los documentos existentes (ID = nombre) conviven sin
cambios. No se migran datos (Principio III).

**Alternativas consideradas**:
- *Seguir usando el nombre como ID*: rechazada por los choques de nombres y la fricción
  al editar el nombre.
- *Migrar los documentos viejos a IDs nuevos*: innecesario y riesgoso; se evita.

## 4. Modelo de imágenes: array interno ↔ `img1`…`img10`

**Decisión**: el `ImageUploader` y el formulario trabajan internamente con un **array
ordenado** de imágenes (cada ítem es una URL ya subida o un archivo nuevo pendiente).
Al guardar, el array se **mapea a los campos planos `img1`…`img10`** (resto en `''`).

**Motivo**: el sitio público lee `img1`…`img10` (ProductCard usa `img1` como portada;
ProductInfo recorre `img1..img10`). Mantener ese esquema cumple el Principio III sin
tocar el sitio público, mientras la UI del panel ofrece una experiencia de array
(reordenar, portada, quitar). La portada es simplemente `array[0]` → `img1`.

**Alternativas consideradas**:
- *Migrar a un campo `imagenes: []` (array nativo)*: más limpio, pero obligaría a
  reescribir ProductCard/ProductInfo y migrar datos. Fuera de alcance v1.

## 5. Reordenar fotos: botones vs. drag-and-drop

**Decisión**: reordenar con **botones "◀ / ▶" (mover) y "portada"** por miniatura, más
"quitar". Sin librería de drag-and-drop.

**Motivo**: cero dependencias nuevas (Principio IV) y es robusto en mobile, donde el
drag-and-drop suele ser frágil. Suficiente para 1–10 imágenes.

**Alternativas consideradas**:
- *`@dnd-kit` / `react-beautiful-dnd`*: mejor UX de arrastre, pero agrega peso y
  complejidad no justificada para esta escala.

## 6. Subida y borrado de imágenes en Cloudinary

**Decisión**: subir con el `uploadImageToCloudinary` ya existente (upload preset
unsigned). Al **borrar** una propiedad, se elimina el documento de Firestore pero **no**
se borran los archivos de Cloudinary desde el cliente.

**Motivo**: borrar en Cloudinary requiere el API secret (firma), que no debe estar en el
cliente (Principio II). Dejar imágenes huérfanas no afecta al sitio ni a la usuaria.

**Alternativas consideradas**:
- *Borrar también en Cloudinary*: requeriría una función serverless con el secret;
  fuera de alcance v1. Se registra como deuda (limpieza diferida).

## 7. Feedback al usuario y confirmaciones

**Decisión**: usar **SweetAlert2** (ya en el proyecto) para confirmación de borrado y
para toasts de éxito/error en cada operación.

**Motivo**: ya está integrado y en uso (el Admin actual lo usa); estilo consistente y
mensajes claros en español (Principio I). Cero dependencias nuevas.

## 8. Routing y montaje del panel

**Decisión**: ruta `/admin` envuelta en `ProtectedRoute`; si no hay sesión, muestra
`AdminLogin`. `AuthProvider` envuelve la app en `App.jsx`. Se elimina la ruta pública
`/admin123` y el componente `Admin.jsx` viejo.

**Motivo**: centraliza el control de acceso en un único guard reutilizable y deja una
sola entrada al panel. La sesión persiste vía el SDK de Firebase Auth.

**Alternativas consideradas**:
- *Mantener `/admin123` además del nuevo*: rechazada — dejaría viva la puerta insegura.

## Resumen de impacto en dependencias

- **Nuevas dependencias**: ninguna. (`firebase/auth` ya viene con `firebase`.)
- **Archivos nuevos**: `propiedadesService.js`, `AuthContext.jsx`, y componentes en
  `components/Admin/` + `firestore.rules`.
- **Archivos modificados**: `firebaseConfig.js`, `App.jsx`.
- **Archivos eliminados**: `components/Admin/Admin.jsx`, `components/Admin/Admin.css`
  (reemplazados).

# Data Model — Panel de administración de propiedades

Fuente de verdad: colección **`propiedades`** en Firestore. Este modelo refleja el
esquema que ya consume el sitio público; el panel debe respetarlo (Principio III).

## Entidad: Propiedad

Documento en `propiedades`. ID: autogenerado para altas nuevas; los documentos
existentes conservan su ID actual (nombre en mayúsculas con guiones).

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| `nombre` | string | sí | Texto libre. Se muestra capitalizado en el sitio. |
| `precio` | number | sí | Entero en USD. Guardar como número, no string. |
| `categoria` | string (enum) | sí | `casas` \| `departamentos` \| `locales` \| `terrenos` \| `campos`. |
| `subcategoria` | string | según categoría | Ver tabla por categoría. Vacío `''` cuando no aplica. |
| `descripcion` | string | no | Texto largo. |
| `ubicacion` | string | sí | Dirección/localidad. |
| `zona` | string | sí | Se muestra en mayúsculas en la tarjeta. |
| `superficie` | number | sí | m² (o Ha para campos). Número. |
| `ambientes` | number | según categoría | `0` cuando no aplica. |
| `dormitorios` | number | según categoría | `0` cuando no aplica. |
| `banios` | number | según categoría | `0` cuando no aplica. |
| `stock` | boolean | sí | `true` = disponible, `false` = vendida. Siempre explícito. |
| `destacados` | boolean | sí | `true` = destacada. Siempre explícito. |
| `img1`…`img10` | string (URL) | `img1` sí; resto no | URLs de Cloudinary. `img1` = portada. Huecos = `''`. |

### Campos por categoría

| Categoría | superficie | ambientes | dormitorios | banios | subcategoria (opciones) |
|-----------|-----------|-----------|-------------|--------|--------------------------|
| `casas` | m² (sí) | sí | sí | sí | `casas`, `duplex`, `quintas`, `chacras` |
| `departamentos` | m² (sí) | sí | sí | sí | `departamentos`, `monoambientes`, `ph` |
| `locales` | m² (sí) | sí | — | sí | `locales`, `oficinas`, `galpones` |
| `terrenos` | m² (sí) | — | — | — | `barrioscerrados`, `barriosabiertos`, `paraedificios` |
| `campos` | Ha (sí) | — | — | — | (sin subcategoría) |

Los campos que no aplican se guardan como `0` (numéricos) o `''` (subcategoría), para
no romper el render del sitio público, que ya tolera esos valores.

### Reglas de validación (antes de guardar)

- **VR-1**: `nombre` no vacío (trim).
- **VR-2**: `precio` numérico y > 0.
- **VR-3**: `categoria` ∈ enum.
- **VR-4**: si la categoría requiere `subcategoria`, debe estar elegida.
- **VR-5**: `superficie` numérica y ≥ 0.
- **VR-6**: campos numéricos por categoría (`ambientes`/`dormitorios`/`banios`) numéricos
  cuando aplican; `0` cuando no.
- **VR-7**: al menos **una imagen** (`img1` no vacío).
- **VR-8**: `stock` y `destacados` siempre booleanos (default `stock=true`,
  `destacados=false` en altas).
- **VR-9**: máximo **10 imágenes**.

### Transiciones de estado

- `stock`: disponible (`true`) ⇄ vendida (`false`). Toggle desde el listado (US3).
- `destacados`: no destacada (`false`) ⇄ destacada (`true`). Toggle desde el listado (US6).

### Representación interna en el formulario (no persistida tal cual)

El formulario maneja las imágenes como un **array ordenado** `imagenes[]`, donde cada
ítem es:

- `{ tipo: 'existente', url }` — ya subida (en edición), o
- `{ tipo: 'nueva', file, preview }` — archivo local pendiente de subir.

Al guardar: se suben las `nueva` a Cloudinary (en orden), se obtiene un array final de
URLs y se mapea a `img1`…`img10` (`array[0] → img1`, …; resto `''`). `array[0]` es la
portada.

## Entidad: Usuario administrador

No se almacena en Firestore; vive en Firebase Authentication.

| Atributo | Tipo | Notas |
|----------|------|-------|
| `email` | string | Identificador de acceso. Creado a mano en la consola. |
| `password` | string | Gestionado por Firebase Auth (no se guarda en claro). |
| `uid` | string | Identificador interno de Firebase. |

Sin roles ni permisos granulares en v1: todo usuario autenticado puede gestionar
propiedades.

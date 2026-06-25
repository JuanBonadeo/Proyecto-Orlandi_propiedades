# Research — Panel de administración v2 (UX/UI)

Decisiones de diseño (Phase 0). Formato: Decisión / Motivo / Alternativas.

## 1. Control de estado disponible/vendida

**Decisión**: un control tipo "toggle/pill" propio (CSS) por fila, que muestra el estado
actual con color (verde = disponible, rojo = vendida) y cambia con un toque, con
**actualización optimista** (se ve al instante; si la escritura falla, revierte y avisa).

**Motivo**: cumple FR-002 (una acción, instantáneo). El toggle propio mantiene la
coherencia con el diseño custom del panel y no obliga a adoptar el tema Material.

**Alternativas**: MUI `Switch` (mezcla estilos Material con el diseño propio); botón de
texto como en v1 (menos visual, más lento).

## 2. Iconos en vez de emojis

**Decisión**: usar `@mui/icons-material` (ya instalado) para las acciones y controles
(editar, borrar, destacar, mover/portada/quitar foto), cada uno con tooltip/etiqueta.

**Motivo**: consistencia visual y accesibilidad (FR-001, FR-012). Los emojis (◀ ▶ ★ ✕ 📷)
se ven distintos por sistema operativo y son menos claros. MUI ya está en el proyecto.

**Alternativas**: mantener emojis (inconsistente); otra librería de iconos (dependencia
nueva innecesaria).

## 3. Vista previa en vivo

**Decisión**: nuevo componente `PropertyPreview` que renderiza una tarjeta con la
información principal de la propiedad (portada, nombre, zona/ubicación, precio y datos
por categoría, badge "Vendido"). El formulario pasa a un layout de **dos columnas**:
formulario a la izquierda, preview a la derecha (sticky en desktop; en mobile se ubica
arriba del formulario, sin taparlo).

**Motivo**: FR-005..FR-008. Ver el resultado mientras se carga es la mejora de mayor
impacto para una persona no técnica. La preview refleja la misma info que el sitio
público (similar a `ProductCard`) para que "lo que ves es lo que se publica".

**Alternativas**: botón "previsualizar" que abre un modal (menos inmediato); abrir el
sitio público en otra pestaña (fricción, no en vivo).

## 4. Estado central y resumen reactivo

**Decisión**: subir el array de propiedades a `AdminPanel` como fuente única. Expone:
- `onMutateLocal(id, cambios)` para actualización optimista (estado/destaque),
- `onChanged()` para recargar tras alta/edición/borrado.
El **resumen** (`AdminStats`) y el listado derivan de ese array, así los conteos se
actualizan solos al cambiar el estado.

**Motivo**: cumple FR-002 (instantáneo) y FR-010 (resumen reactivo) sin queries extra.

**Alternativas**: refetch completo en cada toggle (lento, parpadea); store global tipo
Redux (sobredimensionado para esta escala).

## 5. Resumen calculado en el cliente

**Decisión**: total/disponibles/vendidas/destacadas se calculan en memoria desde el
array ya cargado.

**Motivo**: la escala (cientos) lo permite; evita consultas de agregación en Firestore.

## 6. Progreso de subida de fotos

**Decisión**: mostrar "Subiendo foto X de Y…" contando los archivos a medida que se
suben en `PropertyForm` (que ya itera las fotos nuevas en orden). Sin tocar el servicio
de Cloudinary.

**Motivo**: cumple FR-011 con cambio mínimo. Una barra de progreso por byte exigiría
reescribir la subida con XHR `onprogress`: over-engineering para el valor que aporta.

**Alternativas**: barra por bytes con XHR (más complejo); spinner genérico (no informa
avance).

## Impacto en dependencias

- **Nuevas dependencias**: ninguna.
- **Archivos nuevos**: `AdminStats.jsx`, `PropertyPreview.jsx`.
- **Archivos modificados**: `AdminPanel.jsx`, `PropertyList.jsx`, `PropertyForm.jsx`,
  `ImageUploader.jsx`, `adminPanel.css`.
- **Sin cambios**: `propiedadesService.js`, `AuthContext.jsx`, `firebaseConfig.js`,
  `cloudinaryService.js`, y todo el sitio público.

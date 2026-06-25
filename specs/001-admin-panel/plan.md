# Implementation Plan: Panel de administración de propiedades

**Branch**: `001-admin-panel` | **Date**: 2026-06-25 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-admin-panel/spec.md`

## Summary

Construir un panel de administración protegido por login que permita a la encargada
gestionar el ciclo completo de propiedades —ver/buscar, dar de alta con fotos, editar,
marcar vendida/disponible, destacar y borrar— reutilizando el stack actual
(React + Vite, Firebase Firestore + Auth, Cloudinary).

Dos ejes técnicos:

1. **Seguridad**: incorporar Firebase Authentication (email/contraseña) y reglas de
   Firestore que exijan sesión para escribir, manteniendo lectura pública. Esto cierra
   el acceso abierto del actual `/admin123`.
2. **Gestión + UX**: reemplazar el formulario actual (repetido 10 veces, con
   `document.getElementById`) por un formulario único de alta/edición y un cargador de
   imágenes múltiple con reordenamiento y portada, más un listado con buscador, filtro
   y acciones por fila (vender, destacar, editar, borrar).

El contrato de datos del sitio público (`propiedades` con `img1`…`img10` y campos por
categoría) se mantiene intacto.

## Technical Context

**Language/Version**: JavaScript ES2022, React 18.2

**Primary Dependencies**: `firebase` ^10.10 (Firestore + Auth — ya instalado),
Cloudinary vía upload preset unsigned (ya integrado), `react-router-dom` ^6.22
(HashRouter), `sweetalert2` (confirmaciones/toasts, ya instalado), MUI + react-bootstrap
(UI existente), `framer-motion` (animaciones existentes)

**Storage**: Firebase Firestore, colección `propiedades`. Imágenes en Cloudinary.

**Testing**: el proyecto no tiene framework de tests configurado. Validación manual
guiada por `quickstart.md`. Agregar tests automatizados (Vitest) queda fuera de alcance
de v1 (ver Complexity Tracking / Assumptions).

**Target Platform**: Web SPA en navegadores modernos (desktop y mobile).

**Project Type**: Aplicación web de una sola página, solo frontend, sin backend propio.

**Performance Goals**: las operaciones del panel (listar, guardar, cambiar estado,
borrar) responden en < 2 s con conexión normal. La carga de imágenes muestra estado de
progreso/espera para que la encargada sepa que algo está pasando.

**Constraints**:
- No romper el contrato de datos del sitio público: se conserva el esquema
  `img1`…`img10` y los campos por categoría.
- Secretos (Cloudinary, etc.) en `.env` (`VITE_*`), nunca en el repo.
- Sin servidor propio: la autorización real se delega en las reglas de Firestore.

**Scale/Scope**: orden de cientos de propiedades; 1–3 usuarios administradores; ~5
vistas (login, listado, alta, edición, y subcomponentes). Reutiliza el deploy actual.

## Constitution Check

*GATE: debe pasar antes de Phase 0. Re-evaluado tras Phase 1.*

| Principio | ¿Cumple? | Cómo |
|-----------|----------|------|
| I. Simplicidad operativa para usuarias no técnicas | ✅ | Panel en español; acciones de 1 clic para vender/destacar; confirmación en borrar; feedback con SweetAlert2; un solo formulario claro. |
| II. Seguridad por defecto (no confiar en el cliente) | ✅ | Firebase Auth para entrar + reglas de Firestore que exigen `request.auth != null` para escribir. La ruta deja de ser "secreta". |
| III. No romper el sitio público | ✅ | Se mantiene `img1`…`img10` y los campos por categoría. El cargador trabaja con un array internamente y lo mapea a `img1..img10` al guardar. Lectura pública sigue permitida en las reglas. |
| IV. Reutilizar el stack (YAGNI) | ✅ | Sin dependencias nuevas: `firebase/auth` ya viene en `firebase`. Reordenamiento de fotos con botones (sin librería drag-and-drop). Se elimina el `Admin.jsx` repetido. |
| V. Integridad del modelo de datos | ✅ | Validación previa; números con `Number()`; `stock`/`destacados` siempre booleanos; campos por categoría según reglas vigentes; capa `propiedadesService` centraliza escrituras. |

**Resultado**: PASS. Sin violaciones → "Complexity Tracking" vacío.

## Project Structure

### Documentation (this feature)

```text
specs/001-admin-panel/
├── spec.md              # Especificación (hecha)
├── plan.md              # Este archivo
├── research.md          # Phase 0 — decisiones técnicas
├── data-model.md        # Phase 1 — entidades y validaciones
├── quickstart.md        # Phase 1 — guía de validación manual
├── contracts/           # Phase 1 — contratos (servicio + reglas)
│   ├── propiedades-service.md
│   ├── auth-context.md
│   └── firestore.rules.md
├── checklists/
│   └── requirements.md  # Calidad de la spec (hecho)
└── tasks.md             # Phase 2 — generado por /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── App.jsx                              # MODIFICAR: envolver con AuthProvider; ruta /admin protegida; quitar /admin123
├── context/
│   └── AuthContext.jsx                  # NUEVO: estado de sesión (login/logout/usuario actual)
├── services/
│   ├── firebase/
│   │   └── firebaseConfig.js            # MODIFICAR: exportar `auth = getAuth(app)`
│   ├── cloudinary/
│   │   └── cloudinaryService.js         # REUTILIZAR (uploadImageToCloudinary ya existe)
│   └── propiedadesService.js           # NUEVO: CRUD Firestore (getAll, getById, create, update, remove, setStock, setDestacado)
└── components/
    └── Admin/
        ├── ProtectedRoute.jsx           # NUEVO: redirige a login si no hay sesión
        ├── AdminLogin.jsx               # NUEVO: formulario de login
        ├── AdminPanel.jsx               # NUEVO: layout del panel (header + logout + listado/alta/edición)
        ├── PropertyList.jsx             # NUEVO: tabla + buscador + filtro + acciones por fila
        ├── PropertyForm.jsx             # NUEVO: alta/edición unificado, campos según categoría
        ├── ImageUploader.jsx            # NUEVO: subir varias fotos, miniaturas, reordenar, portada, quitar
        └── admin.css                    # NUEVO: estilos del panel (reemplaza Admin.css)

src/components/Admin/Admin.jsx           # ELIMINAR: formulario viejo repetido (reemplazado por AdminPanel + PropertyForm)

firestore.rules                          # NUEVO: reglas (lectura pública, escritura autenticada) — publicar en consola Firebase
```

**Structure Decision**: SPA frontend-only existente. Toda la feature vive bajo
`src/` siguiendo la convención por-componente ya usada (carpeta `components/Admin/`),
más una capa de servicios (`services/propiedadesService.js`) y un contexto de sesión
(`context/AuthContext.jsx`). No se crea backend; las reglas de Firestore (`firestore.rules`)
son el punto de autorización y se versionan en la raíz del repo.

## Complexity Tracking

> Sin violaciones a la constitución. No aplica.

Nota sobre testing: el proyecto no tiene suite de tests hoy; la validación de v1 es
manual vía `quickstart.md`. No se considera una violación de la constitución (no exige
TDD), pero se deja registrado como deuda conocida para una posible iteración.

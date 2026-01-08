# Plan de Migración: Firebase Storage → Cloudinary

## 📋 Resumen
Migrar todas las imágenes de Firebase Cloud Storage a Cloudinary y actualizar las referencias en Firestore.

## 🖼️ Imágenes Identificadas

### Imágenes de Productos (en Firestore)
- **Ubicación**: Colección `propiedades` → campos `img1` a `img10`
- **Estructura actual**: URLs de Firebase Storage
- **Ejemplo**: `https://firebasestorage.googleapis.com/v0/b/orlandi-propiedades.appspot.com/o/propiedades/{category}/{nombre}/{nombreImagen}?alt=media&token=...`

### Imágenes Estáticas (hardcodeadas en componentes)
1. **Hero1.jsx** - `foto1.png`
2. **Hero2.jsx** - `OIP.jpg`
3. **Contacto.jsx** - `contact.jpg`
4. **Nosotros.jsx** - `nosotros (1).png`
5. **ComprarCasas.jsx** - `casas.jpg`
6. **ComprarDeptos.jsx** - `deptos.jpg`
7. **ComprarLocales.jsx** - `locales.jpg`
8. **ComprarTerrenos.jsx** - `terrenos.jpg`
9. **ComprarRurales.jsx** - `heroComprarRurales.jpg`

## 🔧 Pasos a Seguir

### 1. Configurar Cloudinary
- [ ] Crear cuenta en https://cloudinary.com
- [ ] Obtener Cloud Name y API Key
- [ ] Crear carpeta con estructura similar a Firebase

### 2. Descargar imágenes de Firebase Storage
```bash
# Script: download-firebase-images.js
# Descargará todas las imágenes a carpeta local
```

### 3. Subir imágenes a Cloudinary
```bash
# Script: upload-to-cloudinary.js
# Subirá imágenes manteniendo estructura de carpetas
# Generará CSV con mapeo: Firebase URL → Cloudinary URL
```

### 4. Actualizar Firestore
```bash
# Script: update-firestore-urls.js
# Actualizará todos los documentos en la colección 'propiedades'
# Reemplazará todas las URLs de Firebase por Cloudinary
```

### 5. Actualizar componentes React
- Reemplazar URLs hardcodeadas en:
  - Hero1.jsx
  - Hero2.jsx
  - Contacto.jsx
  - Nosotros.jsx
  - ComprarCasas.jsx
  - ComprarDeptos.jsx
  - ComprarLocales.jsx
  - ComprarTerrenos.jsx
  - ComprarRurales.jsx

### 6. Limpiar Firebase Storage
- Eliminar todas las imágenes de Firebase Storage

## 📊 Mapeo de URLs (después de migración)

Ejemplo de transformación:
```
ANTES:
img1: "https://firebasestorage.googleapis.com/v0/b/orlandi-propiedades.appspot.com/o/propiedades/casas/casa-uno/image1.jpg?alt=media&token=xyz"

DESPUÉS:
img1: "https://res.cloudinary.com/{cloud_name}/image/upload/v{version}/orlandi/propiedades/casas/casa-uno/image1.jpg"
```

## 🔐 Variables de Entorno Necesarias

Crear archivo `.env`:
```
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_API_SECRET=your_api_secret (solo para servidor)
VITE_FIREBASE_API_KEY=existing_key
```

## ⚠️ Precauciones

1. ✅ Hacer backup de Firestore antes de actualizar
2. ✅ Probar en staging primero
3. ✅ No eliminar imágenes de Firebase hasta verificar que todo funcione
4. ✅ Mantener mapeo de URLs antiguas/nuevas

## 📝 Tiempo Estimado

- Configuración Cloudinary: 5-10 min
- Descargar imágenes: 10-20 min (depende cantidad)
- Subir a Cloudinary: 10-20 min
- Actualizar Firestore: 5-10 min
- Actualizar componentes: 15-20 min
- Testing: 20-30 min
- **Total**: 1-1.5 horas

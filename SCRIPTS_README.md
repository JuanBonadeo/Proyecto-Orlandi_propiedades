# Scripts de Migración Firebase → Cloudinary

## 📋 Orden de Ejecución

### 1. Descargar imágenes de Firebase Storage
```bash
node scripts/1-download-firebase-images.js
```
**Requisitos previos:**
- Descargar archivo `serviceAccountKey.json` de Firebase
- Colocar en la raíz del proyecto
- Este script NO se puede ejecutar desde el navegador

**Qué hace:**
- Descarga todas las imágenes del bucket `orlandi-propiedades.appspot.com`
- Crea estructura local en carpeta `firebase-images/`
- Genera `url-mapping.json` con URLs de Firebase

**Output:**
```
firebase-images/
  ├── propiedades/
  │   ├── casas/
  │   ├── departamentos/
  │   └── ...
url-mapping.json
```

---

### 2. Subir imágenes a Cloudinary
```bash
node scripts/2-upload-to-cloudinary.js
```
**Requisitos previos:**
- Tener cuenta en https://cloudinary.com
- Ejecutar script anterior (1-download-firebase-images.js)
- Variables de entorno configuradas en `.env`

**Variables necesarias:**
```env
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_API_SECRET=your_api_secret
```

**Qué hace:**
- Sube todas las imágenes a Cloudinary
- Mantiene estructura de carpetas
- Genera `cloudinary-url-mapping.json` con mapeo completo

**Output:**
```
cloudinary-url-mapping.json
[
  {
    "firebaseUrl": "https://...",
    "cloudinaryUrl": "https://res.cloudinary.com/...",
    "publicId": "orlandi/propiedades/casas/...",
    "fileName": "image.jpg"
  },
  ...
]
```

---

### 3. Actualizar Firestore
```bash
node scripts/3-update-firestore-urls.js
```
**Requisitos previos:**
- Ejecutar script anterior (2-upload-to-cloudinary.js)
- Tener archivo `serviceAccountKey.json`

**Qué hace:**
- Lee `cloudinary-url-mapping.json`
- Itera todos los documentos en colección `propiedades`
- Reemplaza URLs en campos `img1` a `img10`

**Seguridad:**
- ⚠️ Hacer backup de Firestore antes de ejecutar
- Puedes usar Firestore's built-in backup feature

---

### 4. Generar guía de reemplazos en componentes
```bash
node scripts/4-generate-component-replacements.js
```
**Qué hace:**
- Genera `COMPONENT_URL_REPLACEMENTS.json`
- Lista todas las URLs hardcodeadas a reemplazar
- Proporciona guía para actualizar manualmente

---

## 🔧 Configuración Requerida

### Variables de Entorno (`.env`)
```env
# Cloudinary
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_API_SECRET=your_api_secret

# Firebase (si ya existen)
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
```

### serviceAccountKey.json
Descargar desde Firebase Console:
1. Ir a Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Guardar como `serviceAccountKey.json` en raíz del proyecto
4. ⚠️ NO commitear a git - agregar a `.gitignore`

---

## 📊 Mapeos Generados

| Archivo | Contenido |
|---------|-----------|
| `url-mapping.json` | Firebase URLs + rutas locales |
| `cloudinary-url-mapping.json` | Firebase → Cloudinary (1-to-1) |
| `COMPONENT_URL_REPLACEMENTS.json` | Componentes con URLs hardcodeadas |
| `firebase-images/` | Imágenes descargadas (temporal) |

---

## 🚨 Troubleshooting

### Error: "Cannot find module 'firebase-admin'"
```bash
npm install firebase-admin
```

### Error: "Cannot find serviceAccountKey.json"
- Descargar de Firebase Console → Project Settings → Service Accounts
- Asegurarse de estar en directorio correcto

### Error: "Cloudinary upload failed"
- Verificar variables de entorno en `.env`
- Verificar credenciales de Cloudinary
- Asegurarse que Cloud Name está correcto

### Error: "Firestore update timeout"
- Reducir cantidad de actualizaciones por batch
- Aumentar timeout
- Ejecutar durante horarios de menor uso

---

## ✨ Después de la Migración

### Actualizar Componentes Manualmente
1. Abrir cada archivo listado en `COMPONENT_URL_REPLACEMENTS.json`
2. Reemplazar URLs antiguas con nuevas de Cloudinary
3. Probar cada página

### Verificar en Firestore
```javascript
// En Firebase Console → Firestore
// Filtrar colección 'propiedades'
// Verificar que todos img1-img10 apunten a Cloudinary
```

### Limpiar Firebase Storage
1. Ir a Firebase Console → Storage
2. Eliminar todos los archivos en carpeta `propiedades/`
3. ⚠️ Hacerlo solo después de verificar que todo funciona

---

## 📝 Notas Importantes

- Los scripts son **Node.js** (ejecutar en terminal, no en React)
- Mantener backup de `serviceAccountKey.json` de forma segura
- Los URLs de Cloudinary son permanentes - no cambiar
- Usar la estructura de carpetas consistente
- Considerar CDN de Cloudinary para optimizar imágenes

---

## 🔗 Referencias

- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Firestore Batch Updates](https://firebase.google.com/docs/firestore/manage-data/transactions)

# 💻 Comandos de Migración - Copia y Pega

## 📋 SETUP INICIAL

### Copiar configuración de ejemplo
```bash
cp .env.example .env
```
Luego edita `.env` con tus credenciales de Cloudinary:
```
VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name
VITE_CLOUDINARY_API_KEY=tu_api_key
VITE_CLOUDINARY_API_SECRET=tu_api_secret
VITE_CLOUDINARY_UPLOAD_PRESET=orlandi_web
```

### Instalar dependencias
```bash
npm install
npm install cloudinary firebase-admin node-fetch
```

---

## 🚀 MIGRACIÓN - OPCIÓN A (PASO A PASO)

Ejecuta estos comandos en orden:

### Paso 1: Descargar imágenes de Firebase
```bash
npm run migrate:download
```
**Tiempo:** 2-5 minutos
**Output:** Carpeta `firebase-images/` + `url-mapping.json`

### Paso 2: Subir a Cloudinary
```bash
npm run migrate:upload
```
**Tiempo:** 3-10 minutos
**Output:** `cloudinary-url-mapping.json`

### Paso 3: Actualizar Firestore
```bash
npm run migrate:firestore
```
**Tiempo:** 1-3 minutos
**Output:** Firestore actualizado

### Paso 4: Actualizar componentes React
```bash
npm run migrate:components
```
**Tiempo:** <1 minuto
**Output:** 9 componentes actualizados

### Paso 5: Verificar URLs
```bash
npm run migrate:verify
```
**Tiempo:** 5-10 minutos
**Output:** Reporte de verificación

---

## 🚀 MIGRACIÓN - OPCIÓN B (TODO DE UNA)

⚠️ Solo si entiendes qué hace cada paso

```bash
npm run migrate:all
```

Este comando ejecuta automáticamente:
```
migrate:download → migrate:upload → migrate:firestore → 
migrate:components → migrate:verify
```

---

## 🧪 TESTING

### Ejecutar desarrollo local
```bash
npm run dev
```
Abre: http://localhost:5173

En navegador:
- [ ] Todas las imágenes cargan
- [ ] F12 → Network → Filtrar imágenes
- [ ] URLs deben ser de `res.cloudinary.com`
- [ ] Status debe ser 200 (no 404)

### Build para producción
```bash
npm run build
```

### Verificar linting
```bash
npm run lint
```

---

## 🧹 LIMPIEZA (OPCIONAL)

### Eliminar archivos temporales
```bash
rm -rf firebase-images/
rm -f url-mapping.json
rm -f cloudinary-url-mapping.json
rm -f verification-errors.json
rm -f COMPONENT_URL_REPLACEMENTS.json
```

### Eliminar imágenes de Firebase Storage
⚠️ **SOLO DESPUÉS de verificar que todo funciona**

En Firebase Console:
1. Ir a Storage
2. Seleccionar carpeta `propiedades/`
3. Eliminar

---

## 🆘 TROUBLESHOOTING

### Error: "Cannot find module 'cloudinary'"
```bash
npm install cloudinary
```

### Error: "serviceAccountKey.json not found"
1. Descargar de Firebase Console
2. Guardar en raíz del proyecto
3. Ejecutar script nuevamente

### Error: "Cloudinary credentials invalid"
```bash
# Verificar que .env tiene:
cat .env | grep CLOUDINARY

# Deben ser:
# VITE_CLOUDINARY_CLOUD_NAME=...
# VITE_CLOUDINARY_API_KEY=...
# VITE_CLOUDINARY_API_SECRET=...
```

### Las imágenes no cargan en navegador
```bash
# Abrir DevTools
# F12 → Network tab
# Filtrar por imagen
# ¿URL empieza con res.cloudinary.com?
# ¿Status es 200?
```

---

## 📊 VERIFICAR ESTADO

### Verificar que Firestore fue actualizado
En [Firebase Console](https://console.firebase.google.com):
1. Firestore Database
2. Colección: `propiedades`
3. Seleccionar un documento
4. Verificar `img1`, `img2`, etc. tienen URLs de Cloudinary

### Verificar que Cloudinary tiene las imágenes
En [Cloudinary Dashboard](https://cloudinary.com/console/media_library):
1. Ir a Media Library
2. Ver carpeta `orlandi/`
3. Verificar que contiene todas las imágenes

### Verificar componentes fueron actualizados
```bash
# Buscar referencias a Firebase en componentes
grep -r "firebasestorage.googleapis.com" src/components/

# No debería mostrar resultados
```

---

## 📁 ARCHIVOS GENERADOS (AUTOMÁTICO)

Después de ejecutar scripts, se crean:

```
firebase-images/               ← Imágenes descargadas (temporal)
url-mapping.json               ← Mapeo Firebase URLs
cloudinary-url-mapping.json    ← Mapeo Cloudinary URLs
COMPONENT_URL_REPLACEMENTS.json ← Guía de reemplazos en componentes
verification-errors.json       ← Errores si los hay (opcional)
```

---

## 🔐 GIT & SEGURIDAD

### No commitear credenciales
```bash
# Verificar .gitignore contiene:
cat .gitignore

# Debe incluir:
# .env
# serviceAccountKey.json
```

### Hacer commit de cambios seguros
```bash
git add .
git commit -m "chore: migrate images from Firebase Storage to Cloudinary"
git push
```

---

## ⏱️ TIEMPO ESTIMADO

| Comando | Tiempo |
|---------|--------|
| `npm install` | 5 min |
| `npm run migrate:download` | 2-5 min |
| `npm run migrate:upload` | 3-10 min |
| `npm run migrate:firestore` | 1-3 min |
| `npm run migrate:components` | <1 min |
| `npm run migrate:verify` | 5-10 min |
| Testing | 10-15 min |
| **TOTAL** | **30-50 min** |

---

## 🎯 CHECKLIST RÁPIDO

```bash
# 1. Setup
cp .env.example .env
# Edita .env con credenciales

# 2. Instalar
npm install
npm install cloudinary firebase-admin node-fetch

# 3. Ejecutar (en orden)
npm run migrate:download
npm run migrate:upload
npm run migrate:firestore
npm run migrate:components
npm run migrate:verify

# 4. Probar
npm run dev
# Abrir http://localhost:5173
# F12 → Network → Verificar imágenes

# 5. Limpiar (opcional)
rm -rf firebase-images/
rm -f url-mapping.json
```

---

## 📞 DOCUMENTACIÓN

Abrir para más detalles:

```bash
# Guía principal
cat STEP_BY_STEP_MIGRATION.md

# Referencia técnica
cat SCRIPTS_README.md

# Checklist
cat MIGRATION_CHECKLIST.md

# Plan general
cat MIGRATION_PLAN.md

# Guía de navegación
cat MIGRATION_GUIDE.md

# Resumen ejecutivo
cat 00-RESUMEN-MIGRACION.md
```

---

## ✨ ¡LISTO!

Todos los comandos están listos para copiar y pegar.

**Siguiente paso:** Ejecuta los comandos del SETUP INICIAL arriba.

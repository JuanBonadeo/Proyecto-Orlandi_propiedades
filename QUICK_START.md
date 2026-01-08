# 🚀 QUICK START - Migración Firebase → Cloudinary

## En 5 Minutos

### 1️⃣ Obtén tus credenciales
```
Cloudinary Dashboard:
- Cloud Name: xyz123
- API Key: abc456
- API Secret: def789
```

### 2️⃣ Crea `.env` en la raíz
```bash
VITE_CLOUDINARY_CLOUD_NAME=xyz123
VITE_CLOUDINARY_API_KEY=abc456
VITE_CLOUDINARY_API_SECRET=def789
VITE_CLOUDINARY_UPLOAD_PRESET=orlandi_web
```

### 3️⃣ Descargar `serviceAccountKey.json`
Firebase Console → Project Settings → Service Accounts → Generate Key
Guardar en raíz del proyecto

### 4️⃣ Instalar dependencias
```bash
npm install
npm install cloudinary firebase-admin node-fetch
```

### 5️⃣ Ejecutar migración
```bash
# Descarga imágenes de Firebase
npm run migrate:download

# Sube a Cloudinary
npm run migrate:upload

# Actualiza Firestore
npm run migrate:firestore

# Actualiza componentes
npm run migrate:components

# Verifica URLs
npm run migrate:verify
```

### 6️⃣ Probar
```bash
npm run dev
# Abrir http://localhost:5173
# Verificar que todas las imágenes cargan
```

---

## ⏱️ Tiempo Total: ~30-45 minutos

| Paso | Tiempo | Comando |
|------|--------|---------|
| 1. Descargar | 5 min | `npm run migrate:download` |
| 2. Subir | 10 min | `npm run migrate:upload` |
| 3. Firestore | 2 min | `npm run migrate:firestore` |
| 4. Componentes | <1 min | `npm run migrate:components` |
| 5. Verificar | 5 min | `npm run migrate:verify` |
| 6. Testing | 10-15 min | `npm run dev` |

---

## 📋 Checklist Pre-Migración

- [ ] Cuenta Cloudinary creada (gratuita)
- [ ] Credenciales Cloudinary copiadas
- [ ] Service Account Key descargado
- [ ] Archivo `.env` creado
- [ ] `npm install` ejecutado
- [ ] `.gitignore` tiene `serviceAccountKey.json`
- [ ] Backup de Firestore hecho

---

## 🔗 Links Importantes

| Tarea | URL |
|-------|-----|
| Crear Cloudinary | https://cloudinary.com/users/register/free |
| Credenciales | https://cloudinary.com/console/settings/api-keys |
| Firebase | https://console.firebase.google.com |
| Documentación | Ver `STEP_BY_STEP_MIGRATION.md` |

---

## ✅ Verificación Post-Migración

```bash
# 1. Verificar URLs en Firestore
# Ir a Firebase Console → Firestore → propiedades
# img1, img2, ... deben ser URLs de Cloudinary

# 2. Verificar en navegador
npm run dev
# Todas las imágenes deben cargar sin errores (F12 → Network)

# 3. Verificar Storage
# Firebase Console → Storage
# (Opcional) Eliminar carpeta propiedades/
```

---

## 🚨 En Caso de Error

| Error | Solución |
|-------|----------|
| `Cannot find serviceAccountKey.json` | Descargar de Firebase Console |
| `Cloudinary upload failed` | Verificar credenciales en `.env` |
| `Firestore update timeout` | Script debe ejecutarse en Node, no en navegador |
| `Imágenes no cargan` | F12 → Network → verificar URL de Cloudinary |

---

## 📞 Ayuda

Ver documentación completa:
- [STEP_BY_STEP_MIGRATION.md](./STEP_BY_STEP_MIGRATION.md) - Guía detallada
- [SCRIPTS_README.md](./SCRIPTS_README.md) - Documentación técnica
- [MIGRATION_PLAN.md](./MIGRATION_PLAN.md) - Plan completo

# 📝 ACTUALIZACIÓN: Configuración Firebase Centralizada

## ✨ Qué Se Actualizó

He mejorado los scripts de migración para usar la **configuración centralizada de Firebase** que ya tienes en `src/services/firebase/firebaseConfig.js`.

---

## 📦 Archivos Nuevos Creados

### `scripts/firebaseConfig.js`
Archivo centralizado con toda la configuración de Firebase:
- `firebaseConfig` - Config para React
- `firebaseAdminConfig` - Config simplificada para Node.js
- `collections` - Nombres de colecciones
- `imageFields` - Campos de imágenes
- `firebaseStorageRoot` - Carpeta en Firebase Storage
- `cloudinaryRoot` - Carpeta en Cloudinary
- `validateConfig()` - Función de validación

---

## 📝 Archivos Actualizados

### `scripts/1-download-firebase-images.js`
- Ahora importa configuración centralizada
- Ejecuta validación al inicio
- Usa `firebaseAdminConfig.projectId` y `.storageBucket`

### `scripts/3-update-firestore-urls.js`
- Ahora importa configuración centralizada
- Ejecuta validación al inicio
- Usa `collections.propiedades` dinámicamente
- Itera `imageFields` en lugar de hardcodear img1-img10

---

## 🎯 Ventajas

✅ **Un source of truth** - Configuración centralizada
✅ **Mantenimiento fácil** - Cambios en un solo lugar
✅ **Validación automática** - Se verifica al iniciar
✅ **Código limpio** - Sin valores hardcodeados
✅ **Escalable** - Fácil agregar nuevos scripts
✅ **Sincronizado** - Mismos valores que React

---

## 🚀 Uso

Los scripts funcionan exactamente igual que antes:

```bash
npm run migrate:download
npm run migrate:upload
npm run migrate:firestore
npm run migrate:components
npm run migrate:verify
```

Ahora con **validación automática** al inicio:

```
✅ Configuración Firebase válida
   Proyecto: orlandi-propiedades
   Storage: orlandi-propiedades.appspot.com

🔄 Iniciando descarga...
```

---

## 📖 Más Información

Ver documentación completa en: **FIREBASE_CONFIG_CENTRALIZADA.md**

---

## ✅ Cambios Listos

- [x] Crear configuración centralizada
- [x] Actualizar script 1
- [x] Actualizar script 3
- [x] Agregar validación
- [x] Documentar cambios

**Los scripts están listos para usar con configuración centralizada!** 🎉

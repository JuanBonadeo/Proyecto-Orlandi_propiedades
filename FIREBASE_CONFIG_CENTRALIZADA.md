# 🔐 Configuración Centralizada Firebase

## 📋 ¿Qué cambió?

He creado un archivo `firebaseConfig.js` en la carpeta `scripts/` que centraliza toda la configuración de Firebase. Ahora todos los scripts usan la misma configuración que está en tu proyecto React.

---

## 🗂️ Estructura de Configuración

### Antes (cada script con valores hardcodeados)
```javascript
// Cada script tenía valores hardcodeados
const projectId = 'orlandi-propiedades';
const storageBucket = 'orlandi-propiedades.appspot.com';
```

### Ahora (configuración centralizada)
```javascript
// scripts/firebaseConfig.js
export const firebaseAdminConfig = {
  projectId: 'orlandi-propiedades',
  storageBucket: 'orlandi-propiedades.appspot.com'
};

// Cada script importa:
import { firebaseAdminConfig } from './firebaseConfig.js';
```

---

## 📁 Archivo: `scripts/firebaseConfig.js`

Este archivo contiene:

### 1. **firebaseConfig**
Espejo exacto de `src/services/firebase/firebaseConfig.js`
```javascript
{
  apiKey: "...",
  authDomain: "orlandi-propiedades.firebaseapp.com",
  projectId: "orlandi-propiedades",
  storageBucket: "orlandi-propiedades.appspot.com",
  messagingSenderId: "191128302129",
  appId: "1:191128302129:web:f5aa71e8856c8c715f5b10"
}
```

### 2. **firebaseAdminConfig**
Configuración simplificada para scripts Node.js
```javascript
{
  projectId: "orlandi-propiedades",
  storageBucket: "orlandi-propiedades.appspot.com"
}
```

### 3. **collections**
Nombres de colecciones en Firestore
```javascript
{
  propiedades: 'propiedades'
}
```

### 4. **imageFields**
Campos de imágenes en documentos
```javascript
{
  img1: 'img1',
  img2: 'img2',
  // ... img10
}
```

### 5. **Constantes**
```javascript
firebaseStorageRoot: 'propiedades'   // Carpeta en Firebase Storage
cloudinaryRoot: 'orlandi'             // Carpeta en Cloudinary
```

### 6. **validateConfig()**
Función para validar que la configuración es correcta
```javascript
// Se ejecuta al inicio de cada script
validateConfig();
// Output: ✅ Configuración Firebase válida
```

---

## 🔄 Cómo Lo Usan Los Scripts

### Script 1: download-firebase-images.js
```javascript
import { firebaseAdminConfig, firebaseStorageRoot, validateConfig } from './firebaseConfig.js';

validateConfig();

admin.initializeApp({
  credential: admin.credential.cert(serviceAccountKey),
  projectId: firebaseAdminConfig.projectId,
  storageBucket: firebaseAdminConfig.storageBucket
});
```

### Script 3: update-firestore-urls.js
```javascript
import { firebaseAdminConfig, collections, imageFields, validateConfig } from './firebaseConfig.js';

validateConfig();

// Usar collections y imageFields dinámicamente
const snapshot = await db.collection(collections.propiedades).get();

for (const [key, field] of Object.entries(imageFields)) {
  if (data[field]) {
    // Procesar...
  }
}
```

---

## ✨ Ventajas

✅ **Mantenimiento centralizado** - Cambios en un solo lugar
✅ **Sin duplicación** - Un source of truth
✅ **Validación automática** - Se valida al iniciar cada script
✅ **Escalable** - Fácil agregar más configuraciones
✅ **Sincronizado** - Siempre usa los mismos valores
✅ **Seguro** - Valores consistentes en toda la app

---

## 📝 Si Necesitas Cambiar Valores

### Opción 1: Cambiar en firebaseConfig.js (Recomendado)
```javascript
// scripts/firebaseConfig.js
export const firebaseAdminConfig = {
  projectId: 'nuevo-proyecto-id',
  storageBucket: 'nuevo-bucket.appspot.com'
};
```

### Opción 2: Cambiar en src/services/firebase/firebaseConfig.js
Luego actualiza `scripts/firebaseConfig.js` para mantenerlos sincronizados

---

## 🔍 Validación Automática

Cada script ejecuta validación al inicio:

```bash
$ npm run migrate:download
✅ Configuración Firebase válida
   Proyecto: orlandi-propiedades
   Storage: orlandi-propiedades.appspot.com

🔄 Iniciando descarga de imágenes desde Firebase Storage...
```

---

## 📊 Estructura del Proyecto Actualizada

```
proyecto-orlandi/
├── src/
│   └── services/
│       └── firebase/
│           └── firebaseConfig.js  ← Config para React
│
└── scripts/
    ├── firebaseConfig.js           ← Config para Node.js (NUEVO)
    ├── 1-download-firebase-images.js  (usa config centralizada)
    ├── 2-upload-to-cloudinary.js
    ├── 3-update-firestore-urls.js     (usa config centralizada)
    ├── 4-generate-component-replacements.js
    ├── 5-update-components.js
    └── 6-verify-cloudinary-urls.js
```

---

## 🎯 Flujo de Datos

```
firebaseConfig.js (centralizado)
        ↓
    ├─→ Script 1: download
    ├─→ Script 3: firestore update
    └─→ Otros scripts que lo necesiten
```

---

## 💡 Uso Futuro

Si necesitas agregar más scripts o funcionalidades:

```javascript
// Nuevo script que necesita config
import { 
  firebaseAdminConfig, 
  collections, 
  imageFields,
  validateConfig 
} from './firebaseConfig.js';

async function miNuevoScript() {
  validateConfig(); // Verificar configuración
  
  // Tu código usando los valores centralizados
  const projectId = firebaseAdminConfig.projectId;
  const collection = collections.propiedades;
  // etc.
}
```

---

## ✅ Checklist

- [x] Crear `scripts/firebaseConfig.js` con toda la configuración
- [x] Actualizar script 1 para usar config centralizada
- [x] Actualizar script 3 para usar config centralizada
- [x] Agregar validación automática
- [x] Documentar cambios

---

## 🚀 Próximos Pasos

1. **Usa la configuración centralizada** en tus scripts
2. **No hardcodees valores** - importa de firebaseConfig.js
3. **Si cambias credenciales** - actualiza firebaseConfig.js
4. **Mantén sincronizado** con src/services/firebase/firebaseConfig.js

---

**Ahora todos tus scripts usan la configuración centralizada de Firebase!** ✨

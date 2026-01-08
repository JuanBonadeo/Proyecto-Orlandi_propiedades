# 🚀 Guía Paso a Paso: Migración Firebase Storage → Cloudinary

## 📋 Requisitos Previos

Antes de empezar, asegúrate de tener:

- [ ] Cuenta en [Cloudinary](https://cloudinary.com) (gratis)
- [ ] Node.js instalado (v14+)
- [ ] Acceso a Firebase Console del proyecto
- [ ] Git configurado (para versionado)

---

## 🔧 PASO 1: Preparar Credenciales de Cloudinary

### 1.1 Crear cuenta en Cloudinary
1. Ir a https://cloudinary.com/users/register/free
2. Registrarse con email y contraseña
3. Verificar email

### 1.2 Obtener credenciales
1. Ir a [Cloudinary Dashboard](https://cloudinary.com/console/settings/api-keys)
2. Copiar los datos:
   - **Cloud Name** (tu URL única)
   - **API Key** (público)
   - **API Secret** (privado - guardar de forma segura)

### 1.3 Crear Upload Preset (opcional pero recomendado)
1. En Cloudinary Dashboard → Settings → Upload
2. Click "Add upload preset"
3. Nombre: `orlandi_web` (o similar)
4. Signing Mode: `Unsigned`
5. Click Save

---

## 🔑 PASO 2: Preparar Firebase Credentials

### 2.1 Descargar Service Account Key
1. Ir a [Firebase Console](https://console.firebase.google.com)
2. Proyecto: `orlandi-propiedades`
3. Ir a Project Settings (engranaje) → Service Accounts
4. Click "Generate New Private Key"
5. Guardar como `serviceAccountKey.json` **en la raíz del proyecto**

### 2.2 Agregar a .gitignore
Asegúrate que `.gitignore` contiene:
```
serviceAccountKey.json
```

---

## 🌍 PASO 3: Configurar Variables de Entorno

### 3.1 Crear archivo `.env` en la raíz
Copia el contenido de `.env.example` y completa con tus datos:

```bash
cp .env.example .env
```

### 3.2 Editar `.env` con tus credenciales
```env
# Cloudinary (obtenido en PASO 1)
VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name
VITE_CLOUDINARY_API_KEY=tu_api_key
VITE_CLOUDINARY_API_SECRET=tu_api_secret
VITE_CLOUDINARY_UPLOAD_PRESET=orlandi_web

# Firebase (ya existen, no cambiar)
VITE_FIREBASE_API_KEY=AIzaSyCGoUet4erGUAB6Am-nL_wazVisQhLF7m0
VITE_FIREBASE_AUTH_DOMAIN=orlandi-propiedades.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=orlandi-propiedades
VITE_FIREBASE_STORAGE_BUCKET=orlandi-propiedades.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=191128302129
VITE_FIREBASE_APP_ID=1:191128302129:web:f5aa71e8856c8c715f5b10
```

### 3.3 Instalar paquetes necesarios
```bash
npm install cloudinary firebase-admin node-fetch
```

---

## ⚠️ PASO 4: Hacer Backup de Firestore

Antes de modificar datos, hacer backup:

1. Ir a [Firebase Console](https://console.firebase.google.com)
2. Firestore Database → ... (menú) → Backups
3. Click "Create Backup"
4. Esperar a que se complete

---

## 🔄 PASO 5: Ejecutar Migración

### ⚠️ IMPORTANTE: Ejecutar EN ORDEN

Abre una terminal en la raíz del proyecto y ejecuta los scripts en este orden:

#### 5.1 Descargar imágenes de Firebase Storage
```bash
npm run migrate:download
```

**Salida esperada:**
```
✅ Descarga completada: 45 imágenes
📄 Mapeo de URLs guardado en: ./url-mapping.json
📁 Imágenes descargadas en: ./firebase-images
```

**Tiempo estimado:** 2-5 min (depende cantidad de imágenes)

---

#### 5.2 Subir imágenes a Cloudinary
```bash
npm run migrate:upload
```

**Salida esperada:**
```
✅ 45/45 - propiedades/casas/casa-uno/image1.jpg
✨ Carga completada: 45 imágenes
📄 Mapeo de URLs Cloudinary guardado en: ./cloudinary-url-mapping.json
```

**Tiempo estimado:** 3-10 min

**Nota:** Verifica en [Cloudinary Dashboard](https://cloudinary.com/console/media_library) que las imágenes estén subidas

---

#### 5.3 Actualizar Firestore
```bash
npm run migrate:firestore
```

**Salida esperada:**
```
✅ Documento actualizado: CASA-UNO
✅ Documento actualizado: CASA-DOS
...
✨ Actualización completada
📊 Documentos actualizados: 15
📊 Total de URLs reemplazadas: 45
```

**Tiempo estimado:** 1-3 min

**⚠️ CRITICAL:** Verificar que esto funciona correctamente antes de continuar

---

#### 5.4 Actualizar componentes React
```bash
npm run migrate:components
```

**Salida esperada:**
```
✅ src/components/Hero1/Hero1.jsx
✅ src/components/Hero2/Hero2.jsx
...
✨ Actualización completada
📊 Componentes actualizados: 9/9
```

**Tiempo estimado:** <1 min

---

#### 5.5 Verificar URLs de Cloudinary
```bash
npm run migrate:verify
```

**Salida esperada:**
```
✅ 1/45 - OK: image1.jpg
✅ 2/45 - OK: image2.jpg
...
📊 Resultados:
   ✅ URLs correctas: 45
   ❌ URLs fallidas: 0
   📈 Tasa de éxito: 100.00%
```

**Tiempo estimado:** 5-10 min

---

## ✅ PASO 6: Verificar Migración

### 6.1 Verificar en Firebase Console
1. Ir a [Firebase Console](https://console.firebase.google.com)
2. Firestore Database
3. Abrir colección `propiedades`
4. Seleccionar un documento
5. Verificar que `img1`, `img2`, etc. apunten a URLs de Cloudinary
   ```
   img1: https://res.cloudinary.com/...
   ```

### 6.2 Probar en el navegador
1. Ejecutar: `npm run dev`
2. Ir a http://localhost:5173
3. Verificar que TODAS las imágenes carguen correctamente
4. Revisar cada página:
   - ✅ Home (carrusel de imágenes)
   - ✅ Casas, Departamentos, Locales, Terrenos, Rurales
   - ✅ Página de contacto
   - ✅ Página Nosotros
   - ✅ Ofertas destacadas

### 6.3 Verificar en Consola del Navegador
- Abrir DevTools (F12)
- Ir a tab "Network" o "Console"
- ❌ NO deben haber errores de imágenes rotas (404)
- ✅ Todas las imágenes deben venir de `res.cloudinary.com`

---

## 🧹 PASO 7: Limpiar Firebase Storage (OPCIONAL)

⚠️ **SOLO DESPUÉS de verificar que todo funciona perfectamente**

1. Ir a [Firebase Console](https://console.firebase.google.com)
2. Storage
3. Seleccionar la carpeta `propiedades/`
4. Eliminar (no es recuperable)

**Ventajas:**
- Reducir costo de almacenamiento
- Simplificar gestión de archivos

**Desventajas:**
- No hay rollback
- Asegúrate de tener backup

---

## 🔄 Limpiar Archivos Temporales (OPCIONAL)

Después de todo verificado, puedes eliminar:
```bash
rm -rf firebase-images/
rm -f url-mapping.json
rm -f cloudinary-url-mapping.json
rm -f verification-errors.json (si existe)
rm -f COMPONENT_URL_REPLACEMENTS.json (si existe)
```

---

## 📊 Checklist Final

- [ ] Credenciales de Cloudinary obtenidas
- [ ] Service Account Key descargado y en `.gitignore`
- [ ] Variables de entorno configuradas en `.env`
- [ ] Backup de Firestore hecho
- [ ] Script 5.1 ejecutado (descargar imágenes)
- [ ] Script 5.2 ejecutado (subir a Cloudinary)
- [ ] Script 5.3 ejecutado (actualizar Firestore)
- [ ] Script 5.4 ejecutado (actualizar componentes)
- [ ] Script 5.5 ejecutado (verificar URLs)
- [ ] Verificaciones de navegador pasadas
- [ ] No hay errores en DevTools
- [ ] Google Cloud Console limpio (opcional)
- [ ] `.gitignore` contiene archivos sensibles

---

## 🚨 Si Algo Sale Mal

### "No encuentra cloudinary-url-mapping.json"
- Asegúrate de ejecutar los scripts EN ORDEN
- Verifica que el script anterior se completó

### "Error de autenticación en Firestore"
- Verifica que `serviceAccountKey.json` está en la raíz
- Verifica que no está en `.gitignore`

### "Cloudinary upload failed"
- Verifica credenciales en `.env`
- Verifica que Cloud Name está correcto
- Comprueba en [Cloudinary Dashboard](https://cloudinary.com/console/media_library)

### "Las imágenes no cargan en el navegador"
- Abre DevTools (F12)
- Revisa la pestaña "Network"
- ¿Qué error muestra para cada imagen?
- ¿La URL de Cloudinary es correcta?

---

## 📞 Soporte

Documentación completa en [SCRIPTS_README.md](./SCRIPTS_README.md)

Documentación técnica en [MIGRATION_PLAN.md](./MIGRATION_PLAN.md)

---

## 📝 Notas Importantes

1. **Seguridad:** No commitear `.env` ni `serviceAccountKey.json` a git
2. **Almacenamiento:** Cloudinary tiene plan gratuito con límites
3. **CDN:** Las URLs de Cloudinary incluyen CDN automático
4. **Formato:** Cloudinary comprime y optimiza automáticamente
5. **Rollback:** Mantener backup de Firestore durante 1-2 semanas

---

**¡Migración completada!** 🎉

Si todo funcionó correctamente, tu aplicación está usando Cloudinary en lugar de Firebase Storage.

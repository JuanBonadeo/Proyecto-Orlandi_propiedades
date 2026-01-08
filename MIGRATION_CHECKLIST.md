# 📋 Checklist de Migración - Firebase Storage → Cloudinary

## ⚙️ Preparación Inicial
- [x] **Crear cuenta Cloudinary**
  - [ ] Ir a https://cloudinary.com
  - [ ] Registrarse (plan gratuito)
  - [ ] Verificar email

- [x] **Obtener credenciales Cloudinary**
  - [ ] Cloud Name: `_________________________`
  - [ ] API Key: `_________________________`
  - [ ] API Secret: `_________________________`

- [ ] **Descargar Service Account Key de Firebase**
  - [ ] Firebase Console → Project Settings → Service Accounts
  - [ ] Generate New Private Key
  - [ ] Guardar como `serviceAccountKey.json` en raíz

- [ ] **Configurar variables de entorno**
  - [ ] Crear `.env` (copiar de `.env.example`)
  - [ ] Completar credenciales de Cloudinary
  - [ ] Verificar que `.gitignore` incluye `.env` y `serviceAccountKey.json`

- [ ] **Instalar dependencias**
  ```bash
  npm install
  npm install cloudinary firebase-admin node-fetch
  ```

---

## 🔄 Ejecución de Scripts

### Paso 1: Descargar Imágenes de Firebase
- [ ] Ejecutar: `npm run migrate:download`
- [ ] Verificar carpeta `firebase-images/` creada
- [ ] Verificar archivo `url-mapping.json` generado
- [ ] Verificar cantidad de imágenes descargadas
  ```
  Esperado: ~45-50 imágenes (puede variar)
  ```

### Paso 2: Subir a Cloudinary
- [ ] Ejecutar: `npm run migrate:upload`
- [ ] Verificar archivo `cloudinary-url-mapping.json` generado
- [ ] Ir a Cloudinary Dashboard → Media Library
- [ ] Verificar carpeta `orlandi/` con imágenes subidas
- [ ] Verificar cantidad: debe coincidir con descargas

### Paso 3: Actualizar Firestore
- [ ] **HACER BACKUP ANTES** (Firebase Console → Backups)
- [ ] Ejecutar: `npm run migrate:firestore`
- [ ] Verificar cantidad de documentos actualizados
- [ ] Ir a Firebase Console → Firestore
- [ ] Abrir colección `propiedades`
- [ ] Seleccionar un documento al azar
- [ ] Verificar que `img1`, `img2`, etc. tienen URLs de Cloudinary
  ```
  Esperado: https://res.cloudinary.com/tu_cloud_name/image/upload/...
  ```

### Paso 4: Actualizar Componentes React
- [ ] Ejecutar: `npm run migrate:components`
- [ ] Verificar cantidad de componentes actualizados
  ```
  Esperado: 9/9 componentes
  ```
- [ ] Verificar visualmente que archivos fueron modificados:
  - [ ] `src/components/Hero1/Hero1.jsx`
  - [ ] `src/components/Hero2/Hero2.jsx`
  - [ ] `src/components/Contacto/Contacto.jsx`
  - [ ] `src/components/Nosotros/Nosotros.jsx`
  - [ ] `src/components/ComprarCasas/ComprarCasas.jsx`
  - [ ] `src/components/ComprarDeptos/ComprarDeptos.jsx`
  - [ ] `src/components/ComprarLocales/ComprarLocales.jsx`
  - [ ] `src/components/ComprarTerrenos/ComprarTerrenos.jsx`
  - [ ] `src/components/ComprarRurales/ComprarRurales.jsx`

### Paso 5: Verificar URLs de Cloudinary
- [ ] Ejecutar: `npm run migrate:verify`
- [ ] Verificar tasa de éxito (debe ser 100%)
  ```
  Esperado: ✅ URLs correctas: 45-50
             ❌ URLs fallidas: 0
             📈 Tasa de éxito: 100.00%
  ```
- [ ] Si hay errores, revisar `verification-errors.json`

---

## ✅ Testing Post-Migración

### Testing en Desarrollo
- [ ] Ejecutar: `npm run dev`
- [ ] Abrir http://localhost:5173 en navegador
- [ ] Navegar a cada página y verificar imágenes:

#### Páginas a Verificar
- [ ] **Home**
  - [ ] Carrusel hero carga (foto1.png)
  - [ ] Sección "Nuestra Misión" carga (OIP.jpg)
  - [ ] Ofertas destacadas cargan (img1-img10 de propiedades)

- [ ] **Casas**
  - [ ] Header imagen carga (casas.jpg)
  - [ ] Listado de casas carga todas las imágenes
  - [ ] Click en casa abre modal con todas las imágenes

- [ ] **Departamentos**
  - [ ] Header imagen carga (deptos.jpg)
  - [ ] Listado de departamentos carga todas las imágenes

- [ ] **Locales Comerciales**
  - [ ] Header imagen carga (locales.jpg)
  - [ ] Listado carga todas las imágenes

- [ ] **Terrenos**
  - [ ] Header imagen carga (terrenos.jpg)
  - [ ] Listado carga todas las imágenes

- [ ] **Propiedades Rurales**
  - [ ] Header imagen carga (heroComprarRurales.jpg)
  - [ ] Listado carga todas las imágenes

- [ ] **Contacto**
  - [ ] Header imagen carga (contact.jpg)

- [ ] **Nosotros**
  - [ ] Header imagen carga (nosotros.jpg)

#### Verificación en DevTools (F12)
- [ ] Abrir Console
- [ ] No deben haber errores (color rojo)
- [ ] Buscar por "404" → no debe haber resultados

- [ ] Abrir Network tab
- [ ] Filtrar por imagen
- [ ] Verificar que **TODAS** las imágenes vienen de:
  ```
  res.cloudinary.com
  ```
- [ ] Status de todas las imágenes debe ser **200** (no 404)

### Performance Check
- [ ] Imágenes cargan rápidamente
- [ ] No hay parpadeos o cambios de tamaño
- [ ] Las imágenes se ven nítidas

---

## 🧹 Limpieza (Después de Verificar Todo)

### Eliminar Almacenamiento Temporal
- [ ] Ejecutar en terminal:
  ```bash
  rm -rf firebase-images/
  rm -f url-mapping.json
  rm -f cloudinary-url-mapping.json
  ```

### Limpiar Firebase Storage (OPCIONAL - Solo si está 100% seguro)
- [ ] Firebase Console → Storage
- [ ] Seleccionar carpeta `propiedades/`
- [ ] Eliminar (⚠️ irreversible)
- [ ] Verificar que Storage está vacío (o solo backup)

### Actualizar Documentación
- [ ] Actualizar `MIGRATION_PLAN.md` (marcar como completado)
- [ ] Guardar este checklist como histórico

---

## 🔐 Seguridad & Git

- [ ] `.gitignore` contiene:
  ```
  .env
  serviceAccountKey.json
  firebase-images/
  ```

- [ ] NO commitear a git:
  - [ ] `.env` con credenciales reales
  - [ ] `serviceAccountKey.json`
  - [ ] `firebase-images/` (carpeta temporal)
  - [ ] `url-mapping.json` (contiene datos sensibles)

- [ ] Commit de cambios seguros:
  ```bash
  git add .
  git commit -m "chore: migrate images from Firebase Storage to Cloudinary"
  git push
  ```

---

## 📊 Resultados Finales

### Base de Datos (Firestore)
- [ ] Total de documentos en `propiedades`: `_____`
- [ ] Documentos con img1-img10 actualizado: `_____`
- [ ] Total de URLs reemplazadas: `_____`

### Cloudinary
- [ ] Total de imágenes subidas: `_____`
- [ ] Espacio usado: `_____ MB`
- [ ] Imágenes organizadas en carpeta `orlandi/`

### Componentes
- [ ] Componentes actualizados: `9/9`
- [ ] URLs hardcodeadas reemplazadas: `_____`

### Verificación
- [ ] Tasa de éxito de URLs: `____%`
- [ ] URLs fallidas: `_____`

---

## 🚨 Resolución de Problemas

### Problema: Scripts no encuentran archivos
**Solución:**
- [ ] Verificar estar en directorio correcto (raíz del proyecto)
- [ ] Verificar que `serviceAccountKey.json` está en raíz
- [ ] Ejecutar `npm install` nuevamente

### Problema: Credenciales de Cloudinary inválidas
**Solución:**
- [ ] Ir a https://cloudinary.com/console/settings/api-keys
- [ ] Copiar credenciales exactas
- [ ] Verificar que no hay espacios extras
- [ ] Asegurarse de usar Cloud **Name** no URL

### Problema: Firestore update falla
**Solución:**
- [ ] Verificar que `serviceAccountKey.json` es válido
- [ ] Verificar permisos en Firebase (Security Rules)
- [ ] Intentar con menos documentos primero

### Problema: Imágenes no cargan en navegador
**Solución:**
- [ ] F12 → Network → filtrar por imagen
- [ ] ¿URLs apuntan a `res.cloudinary.com`?
- [ ] ¿Status es 200 o 404?
- [ ] ¿Imagen existe en Cloudinary Dashboard?

---

## 📞 Documentación Adicional

- 📖 [STEP_BY_STEP_MIGRATION.md](./STEP_BY_STEP_MIGRATION.md) - Guía detallada paso a paso
- 🚀 [QUICK_START.md](./QUICK_START.md) - Inicio rápido
- 🔧 [SCRIPTS_README.md](./SCRIPTS_README.md) - Documentación técnica de scripts
- 📋 [MIGRATION_PLAN.md](./MIGRATION_PLAN.md) - Plan de migración completo

---

## ✨ ¡Migración Completada!

Cuando hayas marcado todos los checkboxes ✅, tu aplicación está completamente migrada a Cloudinary.

**Fecha de completación:** `_________________`

**Realizado por:** `_________________`

**Notas finales:** 
```




```

# Contrato — Reglas de seguridad de Firestore

Archivo a versionar en la raíz: `firestore.rules`. Debe publicarse en la consola de
Firebase (o vía Firebase CLI) para tener efecto.

Objetivo (Principio II): **lectura pública** de `propiedades` (el sitio la necesita sin
login) + **escritura solo autenticada**.

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Propiedades: cualquiera puede leer; solo usuarios autenticados pueden escribir.
    match /propiedades/{propiedadId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }

    // Resto: cerrado por defecto.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### Notas

- `allow read: if true` mantiene funcionando el sitio público (listados, detalle,
  destacadas) sin sesión.
- `request.auth != null` cubre create/update/delete: ninguna escritura sin sesión, ni
  siquiera saltando la interfaz.
- El bloque `/{document=**}` deja el resto de colecciones cerrado (defensa en
  profundidad).
- **Acción manual**: publicar estas reglas en Firebase. Verificación en `quickstart.md`.

### Verificación esperada

| Escenario | Resultado esperado |
|-----------|--------------------|
| Lectura de `propiedades` sin login | ✅ permitido |
| Crear/editar/borrar sin login | ❌ denegado |
| Crear/editar/borrar con login | ✅ permitido |
